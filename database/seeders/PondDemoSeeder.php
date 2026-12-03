<?php

namespace Database\Seeders;

use App\Http\Controllers\Api\PondController;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

/**
 * Sample data for the fermentation-pit plan: one septic pumping into every empty pit, so all
 * 31 pits are in use, each on a different day of its cycle (no two pits share a day count).
 * Pits that already hold sludge are left as they are, and their day counts are kept free.
 *
 * Not part of DatabaseSeeder; run it on its own:
 *   php artisan db:seed --class=PondDemoSeeder
 * Running it again replaces its own records (marked in `remark`) with a fresh set dated
 * from today. To remove them, delete the septic_pumpings rows whose remark is MARK.
 */
class PondDemoSeeder extends Seeder
{
    public const MARK = 'ข้อมูลทดลองแผนผังบ่อหมัก';

    /** Fee per cubic metre, as in the sample pumpings (8 m³ = 2,000 baht). */
    private const FEE_PER_M3 = 250;

    public function run(): void
    {
        DB::table('septic_pumpings')->where('remark', self::MARK)->delete();

        $admin = User::role('super-admin')->orderBy('id')->first();
        $request = Request::create('/api/ponds');
        $request->setUserResolver(fn () => $admin);
        $ponds = collect(app(PondController::class)->index($request)->getData(true)['data']);

        $today = Carbon::today('Asia/Bangkok');
        $taken = $ponds->where('status', '!=', 'empty')->pluck('cycle_day')->map(fn ($day) => (int) $day)->all();
        $empty = $ponds->where('status', 'empty')->values();

        // Day counts to hand out: every day of the 28-day cycle first, then a few overdue pits.
        $pool = array_values(array_diff([...range(1, PondController::FERMENT_DAYS), 30, 32, 35, 38, 42, 47, 53, 60], $taken));
        $pool = array_slice($pool, 0, $empty->count());
        mt_srand(31);
        shuffle($pool);

        // A fill dated before a pit's last release would count as released with it, so a pit
        // released recently can only take a day count up to the days since that release.
        $releasedOn = DB::table('sludge_drying_batches')->groupBy('pond_id')
            ->selectRaw('pond_id, MAX(released_on) AS released_on')->pluck('released_on', 'pond_id');
        $maxDay = fn (array $pond) => isset($releasedOn[$pond['id']])
            ? (int) Carbon::parse($releasedOn[$pond['id']], 'Asia/Bangkok')->diffInDays($today) + 1
            : PHP_INT_MAX;

        $now = now();
        $rows = [];
        foreach ($empty->sortBy(fn ($pond) => $maxDay($pond))->values() as $pond) {
            $limit = $maxDay($pond);
            $key = collect($pool)->search(fn ($day) => $day <= $limit);
            if ($key === false) {
                $this->command?->warn("{$pond['name']}: ไม่มีจำนวนวันที่ว่างพอ ข้ามไป");
                continue;
            }
            $day = $pool[$key];
            array_splice($pool, $key, 1);
            $volume = mt_rand(8, 24) / 2; // 4–12 m³ in half-cubic-metre steps
            $date = $today->copy()->subDays($day - 1)->toDateString();
            $rows[] = [
                'service_date' => $date,
                'end_date' => $date,
                'service_users_count' => null,
                'volume' => $volume,
                'fee_amount' => $volume * self::FEE_PER_M3,
                'pond_id' => $pond['id'],
                'remark' => self::MARK,
                'created_by' => $admin?->id,
                'updated_by' => $admin?->id,
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }
        DB::table('septic_pumpings')->insert($rows);

        $this->command?->info('เพิ่มข้อมูลทดลอง '.count($rows).' บ่อ (บ่อที่มีข้อมูลอยู่แล้ว '.count($taken).' บ่อ ไม่ได้แก้)');
    }
}
