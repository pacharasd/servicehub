<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\ReferenceDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class FermentationPondTest extends TestCase
{
    use RefreshDatabase;

    private User $user;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ReferenceDataSeeder::class);
        $this->user = User::factory()->create();
        $this->user->assignRole('super-admin');
        $this->withSession(['auth_version' => $this->user->auth_version ?? 0])->actingAs($this->user);
        Carbon::setTestNow('2026-12-01 10:00:00');
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    private function pond(int $n): int
    {
        return DB::table('fermentation_ponds')->where('name', "บ่อ {$n}")->value('id');
    }

    private function pump(string $date, ?int $pond, float $volume = 10): void
    {
        $this->postJson('/api/activities/septic-pumpings', ['service_date' => $date, 'service_users_count' => 5, 'volume' => $volume, 'fee_amount' => 1000, 'pond_id' => $pond])->assertCreated();
    }

    public function test_thirty_one_ponds_in_two_rows(): void
    {
        $this->assertSame(31, DB::table('fermentation_ponds')->count());
        $this->assertSame(16, DB::table('fermentation_ponds')->where('row_number', 1)->count());
        $this->assertSame(15, DB::table('fermentation_ponds')->where('row_number', 2)->count());
        $this->assertDatabaseHas('fermentation_ponds', ['name' => 'บ่อ 17', 'row_number' => 2, 'position' => 1]);
        $this->assertDatabaseHas('fermentation_ponds', ['name' => 'บ่อ 31', 'row_number' => 2, 'position' => 15]);
    }

    public function test_pumping_records_pond_and_pond_is_optional(): void
    {
        $this->pump('2026-11-20', $this->pond(5));
        $this->pump('2026-11-21', null);
        $this->assertSame(1, DB::table('septic_pumpings')->whereNotNull('pond_id')->count());
        $this->postJson('/api/activities/septic-pumpings', ['service_date' => '2026-11-22', 'service_users_count' => 1, 'volume' => 1, 'fee_amount' => 1, 'pond_id' => 99999])
            ->assertUnprocessable()->assertJsonValidationErrors('pond_id');
    }

    public function test_status_counts_28_days_from_first_fill_of_the_cycle(): void
    {
        // Pond 5: filled 20 Nov -> ready on 18 Dec, 17 days left on 1 Dec.
        $this->pump('2026-11-20', $this->pond(5), 15.5);
        // Pond 6: filled 1 Oct -> finished 29 Oct.
        $this->pump('2026-10-01', $this->pond(6), 8);

        $ponds = collect($this->getJson('/api/ponds')->assertOk()->json('data'))->keyBy('number');
        $this->assertCount(31, $ponds);

        $this->assertSame('fermenting', $ponds[5]['status']);
        $this->assertSame('2026-11-20', $ponds[5]['cycle_start']);
        $this->assertSame('2026-12-18', $ponds[5]['ready_on']);
        $this->assertSame(17, $ponds[5]['days_left']);
        $this->assertEquals(15.5, $ponds[5]['volume']);
        $this->assertSame(1, $ponds[5]['fills']);

        $this->assertSame('ready', $ponds[6]['status']);
        $this->assertSame('2026-10-29', $ponds[6]['ready_on']);
        $this->assertSame(0, $ponds[6]['days_left']);

        $this->assertSame('empty', $ponds[1]['status']);
        $this->assertNull($ponds[1]['cycle_start']);
        $this->assertSame(1, $ponds[1]['row']);
        $this->assertSame(2, $ponds[31]['row']);
    }

    public function test_day_count_keeps_running_past_28_days(): void
    {
        // Today is 1 Dec. Pond 5 started 20 Nov (day 12); pond 6 started 1 Oct, finished 29 Oct.
        $this->pump('2026-11-20', $this->pond(5), 10);
        $this->pump('2026-10-01', $this->pond(6), 8);

        $ponds = collect($this->getJson('/api/ponds')->assertOk()->json('data'))->keyBy('number');

        $this->assertSame(12, $ponds[5]['cycle_day']);
        $this->assertSame(0, $ponds[5]['days_overdue']);

        $this->assertSame('ready', $ponds[6]['status']);
        $this->assertSame(62, $ponds[6]['cycle_day']);
        $this->assertSame(33, $ponds[6]['days_overdue']);
        $this->assertSame(0, $ponds[6]['days_left']);

        $this->assertNull($ponds[1]['cycle_day']);
        $this->assertNull($ponds[1]['days_overdue']);
    }

    public function test_a_finished_pit_takes_no_new_fill_until_it_is_released(): void
    {
        $this->pump('2026-10-01', $this->pond(7), 8);
        $this->postJson('/api/activities/septic-pumpings', ['service_date' => '2026-11-15', 'service_users_count' => 5, 'volume' => 3, 'fee_amount' => 1000, 'pond_id' => $this->pond(7)])
            ->assertUnprocessable()->assertJsonValidationErrors('pond_id');

        $pond = collect($this->getJson('/api/ponds')->json('data'))->firstWhere('number', 7);
        $this->assertSame('2026-10-01', $pond['cycle_start']);
        $this->assertEquals(8, $pond['volume']);
        $this->assertSame(1, $pond['fills']);
    }

    public function test_viewer_can_read_ponds(): void
    {
        $viewer = User::factory()->create();
        $viewer->assignRole('viewer');
        $this->withSession(['auth_version' => 0])->actingAs($viewer)->getJson('/api/ponds')->assertOk();
    }
}
