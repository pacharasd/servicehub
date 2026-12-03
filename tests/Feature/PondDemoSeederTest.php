<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\PondDemoSeeder;
use Database\Seeders\ReferenceDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class PondDemoSeederTest extends TestCase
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
        Carbon::setTestNow('2026-12-03 10:00:00');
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

    /** @return array<int, array<string, mixed>> */
    private function ponds(): array
    {
        return $this->getJson('/api/ponds')->assertOk()->json('data');
    }

    public function test_fills_every_pit_with_a_different_day_count(): void
    {
        $this->seed(PondDemoSeeder::class);

        $ponds = $this->ponds();
        $days = array_column($ponds, 'cycle_day');
        $this->assertCount(31, $ponds);
        $this->assertNotContains('empty', array_column($ponds, 'status'));
        $this->assertCount(31, array_unique($days));
        $this->assertSame(31, DB::table('septic_pumpings')->where('remark', PondDemoSeeder::MARK)->count());
    }

    public function test_keeps_existing_pits_and_works_around_their_days_and_releases(): void
    {
        // Pit 1 is on day 5 from real records; pit 2 was released today, so it can only start today.
        $this->postJson('/api/activities/septic-pumpings', ['service_date' => '2026-11-29', 'service_users_count' => 5, 'volume' => 9, 'fee_amount' => 1000, 'pond_id' => $this->pond(1)])->assertCreated();
        DB::table('sludge_drying_batches')->insert(['pond_id' => $this->pond(2), 'released_on' => '2026-12-03', 'released_volume' => 5, 'collected_on' => '2026-12-03', 'dried_weight' => 1, 'created_at' => '2026-12-03 08:00:00', 'updated_at' => '2026-12-03 08:00:00']);

        $this->seed(PondDemoSeeder::class);
        $this->seed(PondDemoSeeder::class); // running again replaces its own records

        $ponds = collect($this->ponds())->keyBy('number');
        $this->assertSame(5, $ponds[1]['cycle_day']);
        $this->assertSame(1, $ponds[2]['cycle_day']);
        $this->assertCount(31, $ponds->pluck('cycle_day')->filter()->unique());
        $this->assertSame(30, DB::table('septic_pumpings')->where('remark', PondDemoSeeder::MARK)->count());
    }
}
