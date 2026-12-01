<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

/**
 * Status of the 31 septic fermentation pits (บ่อหมักสิ่งปฏิกูล).
 *
 * A cycle starts with the first fill of an empty or finished pit and ferments for
 * FERMENT_DAYS from that first fill; further fills inside the window join the cycle.
 */
class PondController extends Controller
{
    public const FERMENT_DAYS = 28;

    public function index(Request $request): JsonResponse
    {
        abort_unless($request->user()->can('fermentation-ponds.view'), 403);

        $today = Carbon::today('Asia/Bangkok');
        $fills = DB::table('septic_pumpings')
            ->whereNotNull('pond_id')->whereNull('deleted_at')
            ->orderBy('service_date')->orderBy('id')
            ->get(['pond_id', 'service_date', 'volume'])
            ->groupBy('pond_id');

        $data = DB::table('fermentation_ponds')->orderBy('row_number')->orderBy('position')->get()
            ->map(function ($pond) use ($fills, $today) {
                $cycle = null;
                foreach ($fills->get($pond->id, collect()) as $fill) {
                    $date = Carbon::parse($fill->service_date, 'Asia/Bangkok')->startOfDay();
                    if (! $cycle || $date->gte($cycle['start']->copy()->addDays(self::FERMENT_DAYS))) {
                        $cycle = ['start' => $date, 'volume' => 0.0, 'fills' => 0, 'last' => $date];
                    }
                    $cycle['volume'] += (float) $fill->volume;
                    $cycle['fills']++;
                    $cycle['last'] = $date;
                }

                $readyOn = $cycle ? $cycle['start']->copy()->addDays(self::FERMENT_DAYS) : null;
                $daysLeft = $readyOn ? max(0, (int) $today->diffInDays($readyOn, false)) : null;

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
                    'volume' => $cycle ? round($cycle['volume'], 3) : 0,
                    'fills' => $cycle ? $cycle['fills'] : 0,
                ];
            })->values();

        return response()->json(['data' => $data, 'meta' => ['ferment_days' => self::FERMENT_DAYS, 'today' => $today->toDateString()]]);
    }
}
