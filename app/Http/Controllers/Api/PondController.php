<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\PondOccupancy;
use App\Support\ServiceAudit;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * Status of the 31 septic fermentation pits (บ่อหมักสิ่งปฏิกูล) and their sand drying beds.
 *
 * A pit cycle starts with the fill after the pit was last emptied and ferments for
 * FERMENT_DAYS from it, the day count running on until release. One fill per cycle: a pit
 * holding sludge takes no new pumping until released (App\Support\PondOccupancy). Records
 * saved before that rule may still hold several fills; the cycle logic below groups them.
 * Releasing sludge onto the pit's sand bed empties the pit (fills on or before the release
 * date belong to the released cycle) and starts a drying batch, counted in days until the
 * dried sludge is collected. There is no fixed drying target: staff decide when it is dry.
 */
class PondController extends Controller
{
    public const FERMENT_DAYS = 28;

    private function today(): Carbon
    {
        return Carbon::today('Asia/Bangkok');
    }

    /** Fills of one pit, or all pits, grouped by pond_id. */
    private function fills(?int $pondId = null): Collection
    {
        return DB::table('septic_pumpings')
            ->whereNotNull('pond_id')->whereNull('deleted_at')
            ->when($pondId, fn ($q) => $q->where('pond_id', $pondId))
            ->orderBy('service_date')->orderBy('id')
            ->get(['id', 'pond_id', 'service_date', 'volume', 'created_at'])
            ->groupBy('pond_id');
    }

    private function batches(?int $pondId = null): Collection
    {
        return DB::table('sludge_drying_batches')
            ->when($pondId, fn ($q) => $q->where('pond_id', $pondId))
            ->orderBy('released_on')->orderBy('id')
            ->get()
            ->groupBy('pond_id');
    }

    /**
     * Current fermentation cycle of a pit, ignoring fills already released to the bed.
     * A fill dated before the last release was released with it; a fill on the release date
     * itself was released only if it was recorded before the release (refills on the same day
     * after emptying the pit start the new cycle).
     */
    private function cycle(Collection $fills, ?object $lastRelease): ?array
    {
        $cycle = null;
        foreach ($fills as $fill) {
            if ($lastRelease !== null && ($fill->service_date < $lastRelease->released_on
                || ($fill->service_date === $lastRelease->released_on && (string) $fill->created_at <= (string) $lastRelease->created_at))) {
                continue;
            }
            $date = Carbon::parse($fill->service_date, 'Asia/Bangkok')->startOfDay();
            if (! $cycle || $date->gte($cycle['start']->copy()->addDays(self::FERMENT_DAYS))) {
                $cycle = ['start' => $date, 'volume' => 0.0, 'fills' => 0, 'last' => $date];
            }
            $cycle['volume'] += (float) $fill->volume;
            $cycle['fills']++;
            $cycle['last'] = $date;
        }

        return $cycle;
    }

    private function describe(object $pond, Collection $fills, Collection $batches): array
    {
        $today = $this->today();
        $lastRelease = $batches->sortBy(fn ($batch) => [$batch->released_on, (string) $batch->created_at, $batch->id])->last();
        $cycle = $this->cycle($fills, $lastRelease);
        $readyOn = $cycle ? $cycle['start']->copy()->addDays(self::FERMENT_DAYS) : null;
        $daysLeft = $readyOn ? max(0, (int) $today->diffInDays($readyOn, false)) : null;
        // The count keeps running after 28 days until the sludge is released to the bed.
        $cycleDay = $cycle ? max(1, (int) $cycle['start']->diffInDays($today, false) + 1) : null;
        $daysOverdue = $readyOn ? max(0, (int) $readyOn->diffInDays($today, false)) : null;

        $open = $batches->first(fn ($batch) => $batch->collected_on === null);
        $lastCollected = $batches->filter(fn ($batch) => $batch->collected_on !== null)->sortBy('collected_on')->last();
        $days = fn (string $from, Carbon|string $to) => (int) Carbon::parse($from, 'Asia/Bangkok')->startOfDay()
            ->diffInDays(is_string($to) ? Carbon::parse($to, 'Asia/Bangkok')->startOfDay() : $to, false);

        return [
            'id' => $pond->id,
            'number' => (int) preg_replace('/\D/', '', $pond->name),
            'name' => $pond->name,
            'row' => (int) $pond->row_number,
            'position' => (int) $pond->position,
            'is_active' => (bool) $pond->is_active,
            'status' => ! $cycle ? 'empty' : ($daysLeft > 0 ? 'fermenting' : 'ready'),
            'cycle_start' => $cycle ? $cycle['start']->toDateString() : null,
            'last_fill' => $cycle ? $cycle['last']->toDateString() : null,
            'ready_on' => $readyOn?->toDateString(),
            'days_left' => $cycle ? $daysLeft : null,
            'cycle_day' => $cycleDay,
            'days_overdue' => $daysOverdue,
            'volume' => $cycle ? round($cycle['volume'], 3) : 0,
            'fills' => $cycle ? $cycle['fills'] : 0,
            'bed' => [
                'status' => $open ? 'drying' : 'empty',
                'batch_id' => $open?->id,
                'released_on' => $open?->released_on,
                'released_volume' => $open ? (float) $open->released_volume : null,
                'drying_days' => $open ? max(0, $days($open->released_on, $today)) : null,
                'last_collected_on' => $lastCollected?->collected_on,
                'last_drying_days' => $lastCollected ? $days($lastCollected->released_on, $lastCollected->collected_on) : null,
                'last_dried_weight' => $lastCollected ? (float) $lastCollected->dried_weight : null,
                // The only release that may be cancelled: this pit's most recent one.
                'last_batch_id' => $lastRelease?->id,
            ],
        ];
    }

    public function index(Request $request): JsonResponse
    {
        abort_unless($request->user()->can('fermentation-ponds.view'), 403);

        $fills = $this->fills();
        $batches = $this->batches();
        $data = DB::table('fermentation_ponds')->orderBy('row_number')->orderBy('position')->get()
            ->map(fn ($pond) => $this->describe($pond, $fills->get($pond->id, collect()), $batches->get($pond->id, collect())))
            ->values();

        return response()->json(['data' => $data, 'meta' => ['ferment_days' => self::FERMENT_DAYS, 'today' => $this->today()->toDateString()]]);
    }

    /**
     * Which pits a pumping dated `date` may go into (the pumping form's pit dropdown).
     * `except` is the record being edited, so its own pit stays free for it.
     */
    public function availability(Request $request): JsonResponse
    {
        abort_unless($request->user()->can('fermentation-ponds.view'), 403);
        $input = $request->validate(['date' => ['required', 'date_format:Y-m-d'], 'except' => ['nullable', 'integer']]);
        $record = isset($input['except'])
            ? DB::table('septic_pumpings')->whereNull('deleted_at')->find((int) $input['except'])
            : null;

        $ponds = DB::table('fermentation_ponds')->orderBy('row_number')->orderBy('position')->get(['id']);
        $conflicts = PondOccupancy::conflicts($ponds->pluck('id')->map(fn ($id) => (int) $id)->all(), $input['date'], $record?->id, $record ? (string) $record->created_at : null);

        return response()->json([
            'data' => $ponds->map(fn ($pond) => [
                'id' => (int) $pond->id,
                'available' => ! isset($conflicts[$pond->id]),
                'conflict_date' => $conflicts[$pond->id]->service_date ?? null,
            ])->values(),
            'meta' => ['date' => $input['date'], 'ferment_days' => self::FERMENT_DAYS],
        ]);
    }

    /** ปล่อยตะกอนจากบ่อลงลานทราย: empties the pit and starts a drying batch on its bed. */
    public function release(Request $request, int $pond): JsonResponse
    {
        abort_unless($request->user()->can('fermentation-ponds.update'), 403);
        $row = DB::table('fermentation_ponds')->find($pond);
        abort_unless($row, 404);

        $state = $this->describe($row, $this->fills($pond)->get($pond, collect()), $this->batches($pond)->get($pond, collect()));
        $validated = $request->validate([
            'released_on' => ['required', 'date_format:Y-m-d', 'before_or_equal:'.$this->today()->toDateString()]
                + ($state['cycle_start'] ? [3 => 'after_or_equal:'.$state['cycle_start']] : []),
            'released_volume' => ['required', 'numeric', 'min:0', 'max:99999999999.999', 'decimal:0,3'],
            'remark' => ['nullable', 'string', 'max:1000'],
        ], [
            'released_on.before_or_equal' => 'วันที่ปล่อยตะกอนต้องไม่เกินวันนี้',
            'released_on.after_or_equal' => 'วันที่ปล่อยตะกอนต้องไม่ก่อนวันเริ่มรอบหมัก',
        ]);

        if ($state['status'] === 'empty') {
            throw ValidationException::withMessages(['pond' => [$row->name.' ยังไม่มีสิ่งปฏิกูลในรอบหมัก จึงยังปล่อยตะกอนไม่ได้']]);
        }
        if ($state['bed']['status'] === 'drying') {
            throw ValidationException::withMessages(['pond' => ['ลานทรายของ'.$row->name.' ยังมีตะกอนตากอยู่ ต้องเก็บตะกอนแห้งก่อน']]);
        }

        $id = DB::transaction(function () use ($request, $pond, $validated) {
            $id = DB::table('sludge_drying_batches')->insertGetId([
                'pond_id' => $pond,
                'released_on' => $validated['released_on'],
                'released_volume' => $validated['released_volume'],
                'remark' => ($validated['remark'] ?? null) ?: null,
                'created_by' => $request->user()->id,
                'updated_by' => $request->user()->id,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            ServiceAudit::write('fermentation-ponds.released', 'fermentation-ponds', $id, null, ['pond_id' => $pond, ...$validated]);

            return $id;
        });

        return response()->json(['data' => (array) DB::table('sludge_drying_batches')->find($id), 'message' => 'บันทึกการปล่อยตะกอนลงลานทรายแล้ว'], 201);
    }

    /** เก็บตะกอนแห้ง: closes the drying batch and frees the sand bed. */
    public function collect(Request $request, int $batch): JsonResponse
    {
        abort_unless($request->user()->can('fermentation-ponds.update'), 403);
        $row = DB::table('sludge_drying_batches')->find($batch);
        abort_unless($row, 404);
        if ($row->collected_on !== null) {
            throw ValidationException::withMessages(['batch' => ['ตะกอนชุดนี้เก็บไปแล้ว']]);
        }

        $validated = $request->validate([
            'collected_on' => ['required', 'date_format:Y-m-d', 'after_or_equal:'.$row->released_on, 'before_or_equal:'.$this->today()->toDateString()],
            'dried_weight' => ['required', 'numeric', 'min:0', 'max:99999999999.999', 'decimal:0,3'],
        ], [
            'collected_on.after_or_equal' => 'วันที่เก็บต้องไม่ก่อนวันที่ปล่อยตะกอน',
            'collected_on.before_or_equal' => 'วันที่เก็บต้องไม่เกินวันนี้',
        ]);

        DB::transaction(function () use ($request, $row, $validated) {
            DB::table('sludge_drying_batches')->where('id', $row->id)->update([
                'collected_on' => $validated['collected_on'],
                'dried_weight' => $validated['dried_weight'],
                'updated_by' => $request->user()->id,
                'updated_at' => now(),
            ]);
            ServiceAudit::write('fermentation-ponds.collected', 'fermentation-ponds', $row->id, ['collected_on' => null], $validated);
        });

        return response()->json(['data' => (array) DB::table('sludge_drying_batches')->find($row->id), 'message' => 'บันทึกการเก็บตะกอนแห้งแล้ว']);
    }

    /** ยกเลิกการปล่อยตะกอน: removes the pit's most recent release so its cycle comes back. */
    public function cancel(Request $request, int $batch): JsonResponse
    {
        abort_unless($request->user()->can('fermentation-ponds.update'), 403);
        $row = DB::table('sludge_drying_batches')->find($batch);
        abort_unless($row, 404);
        $latest = DB::table('sludge_drying_batches')->where('pond_id', $row->pond_id)
            ->orderByDesc('released_on')->orderByDesc('created_at')->orderByDesc('id')->first();
        if ($latest->id !== $row->id) {
            throw ValidationException::withMessages(['batch' => ['ยกเลิกได้เฉพาะการปล่อยตะกอนครั้งล่าสุดของบ่อนี้']]);
        }
        // Undoing the release would put the refill into the released cycle: two fills in one pit.
        $refill = DB::table('septic_pumpings')->whereNull('deleted_at')->where('pond_id', $row->pond_id)
            ->where(fn ($query) => $query->where('service_date', '>', $row->released_on)
                ->orWhere(fn ($same) => $same->where('service_date', $row->released_on)->where('created_at', '>', $row->created_at)))
            ->orderBy('service_date')->first();
        if ($refill) {
            throw ValidationException::withMessages(['batch' => ['บ่อนี้ถูกใส่สิ่งปฏิกูลใหม่แล้ว (ใส่เมื่อ '.PondOccupancy::thaiDate($refill->service_date).') ต้องย้ายหรือลบรายการสูบนั้นก่อนจึงยกเลิกการปล่อยได้']]);
        }

        DB::transaction(function () use ($row) {
            DB::table('sludge_drying_batches')->where('id', $row->id)->delete();
            ServiceAudit::write('fermentation-ponds.release-cancelled', 'fermentation-ponds', $row->id, (array) $row, null);
        });

        return response()->json(['message' => 'ยกเลิกการปล่อยตะกอนแล้ว บ่อกลับเป็นรอบหมักเดิม']);
    }
}
