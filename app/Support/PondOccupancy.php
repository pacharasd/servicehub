<?php

namespace App\Support;

use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

/**
 * One fill per fermentation pit per cycle.
 *
 * A pit's releases to its sand bed split its history into periods. A fill belongs to the
 * first release dated after it (or dated the same day but recorded after the fill), or to
 * the open period after the last release — the same rule PondController uses to decide
 * which fills a release emptied. A period holds at most one fill, so a pit holding sludge
 * (fermenting or finished) takes no new pumping until it is released.
 */
final class PondOccupancy
{
    private const MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

    /**
     * The fill already holding the period a fill on $date would join, or null when the pit is free.
     * $recordedAt is the existing record's created_at; null means a new record, which comes
     * after every release already saved.
     */
    public static function conflict(int $pondId, string $date, ?int $exceptId = null, ?string $recordedAt = null): ?object
    {
        return self::conflicts([$pondId], $date, $exceptId, $recordedAt)[$pondId] ?? null;
    }

    /**
     * Conflicting fill per pit for a fill on $date (pits without one are left out).
     *
     * @param  array<int>  $pondIds
     * @return array<int, object>
     */
    public static function conflicts(array $pondIds, string $date, ?int $exceptId = null, ?string $recordedAt = null): array
    {
        $releases = DB::table('sludge_drying_batches')->whereIn('pond_id', $pondIds)
            ->orderBy('released_on')->orderBy('created_at')->orderBy('id')
            ->get(['pond_id', 'released_on', 'created_at'])->groupBy('pond_id');
        $fills = DB::table('septic_pumpings')->whereNull('deleted_at')->whereIn('pond_id', $pondIds)
            ->when($exceptId, fn ($query) => $query->where('id', '!=', $exceptId))
            ->orderBy('service_date')->orderBy('created_at')->orderBy('id')
            ->get(['id', 'pond_id', 'service_date', 'created_at'])->groupBy('pond_id');

        $found = [];
        foreach ($pondIds as $pondId) {
            $pitReleases = $releases->get($pondId, collect())->values();
            $period = self::period($pitReleases, $date, $recordedAt);
            $conflict = $fills->get($pondId, collect())
                ->first(fn ($fill) => self::period($pitReleases, $fill->service_date, (string) $fill->created_at) === $period);
            if ($conflict) {
                $found[$pondId] = $conflict;
            }
        }

        return $found;
    }

    /** Thai message for a rejected fill: which pit, since when, and what to do. */
    public static function message(string $pondName, object $conflict): string
    {
        return "{$pondName} มีสิ่งปฏิกูลอยู่แล้ว (ใส่เมื่อ ".self::thaiDate($conflict->service_date).') ต้องปล่อยลงลานทรายก่อนจึงใส่ใหม่ได้';
    }

    public static function thaiDate(string $date): string
    {
        $day = Carbon::parse($date);

        return $day->day.' '.self::MONTHS[$day->month - 1].' '.($day->year + 543);
    }

    /** Index of the release closing the period a fill belongs to; the release count means the open period. */
    private static function period(Collection $releases, string $date, ?string $recordedAt): int
    {
        foreach ($releases as $index => $release) {
            $before = $date < $release->released_on
                || ($date === $release->released_on && $recordedAt !== null && $recordedAt <= (string) $release->created_at);
            if ($before) {
                return $index;
            }
        }

        return $releases->count();
    }
}
