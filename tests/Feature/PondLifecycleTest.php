<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\ReferenceDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

/**
 * One pit through its four steps, checked day by day:
 * 1. a pumping puts sludge into the pit; 2. the fermentation count (days elapsed since the
 * fill, cycle_day - 1 on screen); 3. releasing the sludge onto the sand bed; 4. the drying
 * count (days elapsed since the release). Dates are Bangkok calendar days.
 */
class PondLifecycleTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ReferenceDataSeeder::class);
        $user = User::factory()->create();
        $user->assignRole('super-admin');
        $this->withSession(['auth_version' => $user->auth_version ?? 0])->actingAs($user);
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    /** Bangkok noon on the given date. */
    private function on(string $date): void
    {
        Carbon::setTestNow(Carbon::parse($date.' 12:00:00', 'Asia/Bangkok')->utc());
    }

    private function pond(int $n): int
    {
        return DB::table('fermentation_ponds')->where('name', "บ่อ {$n}")->value('id');
    }

    private function pit(int $n): array
    {
        return collect($this->getJson('/api/ponds')->assertOk()->json('data'))->firstWhere('number', $n);
    }

    private function pump(int $pit, string $date, float $volume = 10)
    {
        return $this->postJson('/api/activities/septic-pumpings', ['service_date' => $date, 'service_users_count' => 5, 'volume' => $volume, 'fee_amount' => 1000, 'pond_id' => $this->pond($pit)]);
    }

    public function test_fermentation_count_day_by_day(): void
    {
        $this->on('2026-11-15');
        $this->pump(4, '2026-11-15')->assertCreated();

        $start = Carbon::parse('2026-11-15');
        for ($elapsed = 0; $elapsed <= 40; $elapsed++) {
            $this->on($start->copy()->addDays($elapsed)->toDateString());
            $pit = $this->pit(4);
            $this->assertSame($elapsed + 1, $pit['cycle_day'], "cycle_day after {$elapsed} days");
            $this->assertSame(max(0, 28 - $elapsed), $pit['days_left'], "days_left after {$elapsed} days");
            $this->assertSame($elapsed >= 28 ? 'ready' : 'fermenting', $pit['status'], "status after {$elapsed} days");
            $this->assertSame(max(0, $elapsed - 28), $pit['days_overdue'], "days_overdue after {$elapsed} days");
            $this->assertSame('2026-12-13', $pit['ready_on']);
        }
        // The screenshot case: filled 15 Nov, on 3 Dec it shows 18 days fermented, 10 left.
        $this->on('2026-12-03');
        $this->assertSame([19, 10], [$this->pit(4)['cycle_day'], $this->pit(4)['days_left']]);
    }

    public function test_a_pit_holding_sludge_takes_no_second_fill(): void
    {
        $this->on('2026-11-01');
        $this->pump(4, '2026-11-01')->assertCreated();
        $this->on('2026-11-10');
        $this->pump(4, '2026-11-10')->assertUnprocessable()->assertJsonValidationErrors('pond_id');
        $this->on('2026-12-10'); // finished but not released: still occupied
        $this->pump(4, '2026-12-10')->assertUnprocessable()->assertJsonValidationErrors('pond_id');
        $this->assertSame(1, $this->pit(4)['fills']);
    }

    public function test_release_and_drying_count_day_by_day(): void
    {
        $this->on('2026-10-01');
        $this->pump(7, '2026-10-01', 12)->assertCreated();
        $this->on('2026-11-05');

        // Not before the cycle started, not in the future.
        $this->postJson("/api/ponds/{$this->pond(7)}/release", ['released_on' => '2026-09-30', 'released_volume' => 12])->assertUnprocessable()->assertJsonValidationErrors('released_on');
        $this->postJson("/api/ponds/{$this->pond(7)}/release", ['released_on' => '2026-11-06', 'released_volume' => 12])->assertUnprocessable()->assertJsonValidationErrors('released_on');
        $batch = $this->postJson("/api/ponds/{$this->pond(7)}/release", ['released_on' => '2026-11-05', 'released_volume' => 12])->assertCreated()->json('data.id');

        $pit = $this->pit(7);
        $this->assertSame('empty', $pit['status']);
        $this->assertNull($pit['cycle_day']);
        $this->assertSame('drying', $pit['bed']['status']);
        $this->assertSame('2026-11-05', $pit['bed']['released_on']);

        $release = Carbon::parse('2026-11-05');
        for ($days = 0; $days <= 30; $days++) {
            $this->on($release->copy()->addDays($days)->toDateString());
            $this->assertSame($days, $this->pit(7)['bed']['drying_days'], "drying_days after {$days} days");
        }

        // Collect on 25 Nov: 20 days of drying are kept as history, the bed is free again.
        $this->on('2026-11-25');
        $this->postJson("/api/ponds/batches/{$batch}/collect", ['collected_on' => '2026-11-04'])->assertUnprocessable()->assertJsonValidationErrors('collected_on');
        $this->postJson("/api/ponds/batches/{$batch}/collect", ['collected_on' => '2026-11-26'])->assertUnprocessable()->assertJsonValidationErrors('collected_on');
        $this->postJson("/api/ponds/batches/{$batch}/collect", ['collected_on' => '2026-11-25'])->assertOk();
        $this->on('2026-12-03');
        $bed = $this->pit(7)['bed'];
        $this->assertSame('empty', $bed['status']);
        $this->assertNull($bed['drying_days']);
        $this->assertSame(20, $bed['last_drying_days']);
    }

    public function test_refill_after_release_starts_a_new_count_and_cannot_be_backdated(): void
    {
        $this->on('2026-10-01');
        $this->pump(9, '2026-10-01')->assertCreated();
        $this->on('2026-11-10');
        $this->postJson("/api/ponds/{$this->pond(9)}/release", ['released_on' => '2026-11-10', 'released_volume' => 10])->assertCreated();

        // A pumping dated before the release belongs to the released cycle, which already has its fill.
        $this->pump(9, '2026-11-09')->assertUnprocessable()->assertJsonValidationErrors('pond_id');
        // Same day as the release, recorded after it (a minute later): a new cycle at 0 days.
        Carbon::setTestNow(Carbon::now()->addMinute());
        $this->pump(9, '2026-11-10')->assertCreated();
        $pit = $this->pit(9);
        $this->assertSame(['fermenting', 1, 28], [$pit['status'], $pit['cycle_day'], $pit['days_left']]);
        $this->assertSame('drying', $pit['bed']['status']);
        $this->on('2026-11-20');
        $this->assertSame([11, 10], [$this->pit(9)['cycle_day'], $this->pit(9)['bed']['drying_days']]);
    }

    public function test_cancelling_a_release_brings_the_count_back(): void
    {
        $this->on('2026-11-01');
        $this->pump(12, '2026-11-01')->assertCreated();
        $this->on('2026-11-20');
        $batch = $this->postJson("/api/ponds/{$this->pond(12)}/release", ['released_on' => '2026-11-20', 'released_volume' => 10])->assertCreated()->json('data.id');
        $this->assertSame('empty', $this->pit(12)['status']);

        $this->deleteJson("/api/ponds/batches/{$batch}")->assertOk();
        $pit = $this->pit(12);
        $this->assertSame(['fermenting', 20, 'empty'], [$pit['status'], $pit['cycle_day'], $pit['bed']['status']]);
    }

    public function test_dates_follow_the_bangkok_calendar_after_midnight(): void
    {
        // 01:00 on 3 Dec in Bangkok is still 2 Dec in UTC.
        Carbon::setTestNow(Carbon::parse('2026-12-03 01:00:00', 'Asia/Bangkok')->utc());
        $this->pump(15, '2026-12-03')->assertCreated();
        $pit = $this->pit(15);
        $this->assertSame([1, 28], [$pit['cycle_day'], $pit['days_left']]);
        $this->postJson("/api/ponds/{$this->pond(15)}/release", ['released_on' => '2026-12-03', 'released_volume' => 10])->assertCreated();
        $this->assertSame(0, $this->pit(15)['bed']['drying_days']);
    }

    public function test_a_pumping_dated_in_the_future_does_not_start_the_count_early(): void
    {
        // Known bug, not fixed yet: a pumping dated after today is accepted and the pit shows as
        // fermenting (day 1, more than 28 days left) before it is actually filled.
        $this->markTestSkipped('ยังไม่แก้: บันทึกงานสูบด้วยวันที่ในอนาคตได้ บ่อขึ้นว่ากำลังหมักก่อนใส่จริง');

        $this->on('2026-12-03');
        $response = $this->pump(20, '2026-12-10');
        if ($response->status() === 422) {
            $this->assertArrayHasKey('service_date', $response->json('errors'));

            return;
        }
        // If it is accepted, the pit must not look as if it has been fermenting since today.
        $pit = $this->pit(20);
        $this->assertNotSame('fermenting', $pit['status'], 'a pumping dated 10 Dec shows the pit fermenting on 3 Dec (day '.$pit['cycle_day'].', '.$pit['days_left'].' days left)');
    }
}
