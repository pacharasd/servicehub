<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\ReferenceDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class SludgeDryingTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ReferenceDataSeeder::class);
        $user = User::factory()->create();
        $user->assignRole('super-admin');
        $this->withSession(['auth_version' => $user->auth_version ?? 0])->actingAs($user);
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

    private function pump(string $date, int $pond, float $volume = 10): void
    {
        $this->postJson('/api/activities/septic-pumpings', ['service_date' => $date, 'service_users_count' => 5, 'volume' => $volume, 'fee_amount' => 1000, 'pond_id' => $pond])->assertCreated();
    }

    private function pondStatus(int $n): array
    {
        return collect($this->getJson('/api/ponds')->assertOk()->json('data'))->firstWhere('number', $n);
    }

    public function test_release_empties_the_pit_and_starts_counting_drying_days(): void
    {
        $this->pump('2026-10-20', $this->pond(4), 12);
        $this->assertSame('ready', $this->pondStatus(4)['status']);

        $batch = $this->postJson("/api/ponds/{$this->pond(4)}/release", ['released_on' => '2026-11-24', 'released_volume' => 11.5, 'remark' => 'ปล่อยทางท่อหน้าบ่อ'])
            ->assertCreated()->json('data');
        $this->assertSame('2026-11-24', $batch['released_on']);

        $pond = $this->pondStatus(4);
        $this->assertSame('empty', $pond['status']);
        $this->assertNull($pond['cycle_start']);
        $this->assertSame('drying', $pond['bed']['status']);
        $this->assertSame('2026-11-24', $pond['bed']['released_on']);
        $this->assertSame(7, $pond['bed']['drying_days']);
        $this->assertEquals(11.5, $pond['bed']['released_volume']);
        $this->assertDatabaseHas('audit_logs', ['action' => 'fermentation-ponds.released', 'subject_id' => $batch['id']]);
    }

    public function test_a_fill_after_release_starts_a_new_cycle(): void
    {
        $this->pump('2026-10-01', $this->pond(5), 8);
        $this->postJson("/api/ponds/{$this->pond(5)}/release", ['released_on' => '2026-11-01', 'released_volume' => 8])->assertCreated();
        $this->pump('2026-11-20', $this->pond(5), 3);

        $pond = $this->pondStatus(5);
        $this->assertSame('fermenting', $pond['status']);
        $this->assertSame('2026-11-20', $pond['cycle_start']);
        $this->assertEquals(3, $pond['volume']);
    }

    public function test_release_needs_a_filled_pit_a_free_bed_and_valid_values(): void
    {
        $empty = $this->pond(9);
        $this->postJson("/api/ponds/{$empty}/release", ['released_on' => '2026-11-30', 'released_volume' => 1])
            ->assertUnprocessable()->assertJsonValidationErrors('pond');

        $this->pump('2026-10-01', $this->pond(10), 8);
        $this->postJson("/api/ponds/{$this->pond(10)}/release", ['released_on' => '2026-12-02', 'released_volume' => 8])
            ->assertUnprocessable()->assertJsonValidationErrors('released_on');
        $this->postJson("/api/ponds/{$this->pond(10)}/release", ['released_on' => '2026-09-30', 'released_volume' => 8])
            ->assertUnprocessable()->assertJsonValidationErrors('released_on');
        $this->postJson("/api/ponds/{$this->pond(10)}/release", ['released_on' => '2026-11-30', 'released_volume' => -1])
            ->assertUnprocessable()->assertJsonValidationErrors('released_volume');
        $this->postJson("/api/ponds/{$this->pond(10)}/release", ['released_on' => '2026-11-30', 'released_volume' => 8])->assertCreated();

        // The bed still holds drying sludge: a second release onto it is refused.
        $this->pump('2026-11-30', $this->pond(10), 2);
        $this->postJson("/api/ponds/{$this->pond(10)}/release", ['released_on' => '2026-12-01', 'released_volume' => 2])
            ->assertUnprocessable()->assertJsonValidationErrors('pond');
    }

    public function test_collecting_dried_sludge_frees_the_bed_and_keeps_history(): void
    {
        $this->pump('2026-10-01', $this->pond(11), 8);
        $batch = $this->postJson("/api/ponds/{$this->pond(11)}/release", ['released_on' => '2026-11-10', 'released_volume' => 8])->json('data');

        $this->postJson("/api/ponds/batches/{$batch['id']}/collect", ['collected_on' => '2026-11-09', 'dried_weight' => 300])
            ->assertUnprocessable()->assertJsonValidationErrors('collected_on');
        $this->postJson("/api/ponds/batches/{$batch['id']}/collect", ['collected_on' => '2026-11-28'])
            ->assertUnprocessable()->assertJsonValidationErrors('dried_weight');
        $this->postJson("/api/ponds/batches/{$batch['id']}/collect", ['collected_on' => '2026-11-28', 'dried_weight' => 412.5])->assertOk();
        $this->postJson("/api/ponds/batches/{$batch['id']}/collect", ['collected_on' => '2026-11-29', 'dried_weight' => 1])
            ->assertUnprocessable()->assertJsonValidationErrors('batch');

        $pond = $this->pondStatus(11);
        $this->assertSame('empty', $pond['bed']['status']);
        $this->assertSame('2026-11-28', $pond['bed']['last_collected_on']);
        $this->assertSame(18, $pond['bed']['last_drying_days']);
        $this->assertEquals(412.5, $pond['bed']['last_dried_weight']);
        $this->assertDatabaseHas('sludge_drying_batches', ['id' => $batch['id'], 'collected_on' => '2026-11-28', 'dried_weight' => 412.5]);
    }

    public function test_viewer_can_read_but_not_release_or_collect(): void
    {
        $this->pump('2026-10-01', $this->pond(12), 8);
        $batch = $this->postJson("/api/ponds/{$this->pond(12)}/release", ['released_on' => '2026-11-10', 'released_volume' => 8])->json('data');

        $viewer = User::factory()->create();
        $viewer->assignRole('viewer');
        $this->withSession(['auth_version' => 0])->actingAs($viewer);
        $this->getJson('/api/ponds')->assertOk();
        $this->postJson("/api/ponds/{$this->pond(12)}/release", ['released_on' => '2026-11-30', 'released_volume' => 1])->assertForbidden();
        $this->postJson("/api/ponds/batches/{$batch['id']}/collect", ['collected_on' => '2026-11-30', 'dried_weight' => 1])->assertForbidden();
    }
    public function test_list_api_keeps_pond_id_and_adds_the_pit_name(): void
    {
        $this->pump('2026-11-20', $this->pond(7), 4);
        $row = $this->getJson('/api/activities/septic-pumpings')->assertOk()->json('data.0');
        $this->assertSame($this->pond(7), (int) $row['pond_id']);
        $this->assertSame('บ่อ 7', $row['pond']);
    }

    public function test_a_refill_on_the_same_day_as_the_release_starts_a_new_cycle(): void
    {
        $this->pump('2026-11-01', $this->pond(8), 6);
        $this->postJson("/api/ponds/{$this->pond(8)}/release", ['released_on' => '2026-12-01', 'released_volume' => 6])->assertCreated();
        Carbon::setTestNow('2026-12-01 10:05:00');
        $this->pump('2026-12-01', $this->pond(8), 2.5);

        $pond = $this->pondStatus(8);
        $this->assertSame('fermenting', $pond['status']);
        $this->assertSame('2026-12-01', $pond['cycle_start']);
        $this->assertEquals(2.5, $pond['volume']);
    }
    public function test_cancelling_the_latest_release_restores_the_cycle(): void
    {
        $this->pump('2026-11-01', $this->pond(13), 6);
        $first = $this->postJson("/api/ponds/{$this->pond(13)}/release", ['released_on' => '2026-11-10', 'released_volume' => 6])->json('data');
        $this->postJson("/api/ponds/batches/{$first['id']}/collect", ['collected_on' => '2026-11-20', 'dried_weight' => 100])->assertOk();
        $this->pump('2026-11-25', $this->pond(13), 3);
        $second = $this->postJson("/api/ponds/{$this->pond(13)}/release", ['released_on' => '2026-11-28', 'released_volume' => 3])->json('data');
        $this->assertSame($second['id'], $this->pondStatus(13)['bed']['last_batch_id']);

        // Only the latest release of a pit can be cancelled.
        $this->deleteJson("/api/ponds/batches/{$first['id']}")->assertUnprocessable()->assertJsonValidationErrors('batch');

        $this->deleteJson("/api/ponds/batches/{$second['id']}")->assertOk();
        $this->assertDatabaseMissing('sludge_drying_batches', ['id' => $second['id']]);
        $this->assertDatabaseHas('audit_logs', ['action' => 'fermentation-ponds.release-cancelled', 'subject_id' => $second['id']]);
        $pond = $this->pondStatus(13);
        $this->assertSame('fermenting', $pond['status']);
        $this->assertSame('2026-11-25', $pond['cycle_start']);
        $this->assertSame('empty', $pond['bed']['status']);
        $this->assertSame($first['id'], $pond['bed']['last_batch_id']);
    }

    public function test_viewer_cannot_cancel_a_release(): void
    {
        $this->pump('2026-11-01', $this->pond(14), 6);
        $batch = $this->postJson("/api/ponds/{$this->pond(14)}/release", ['released_on' => '2026-11-10', 'released_volume' => 6])->json('data');
        $viewer = User::factory()->create();
        $viewer->assignRole('viewer');
        $this->withSession(['auth_version' => 0])->actingAs($viewer)->deleteJson("/api/ponds/batches/{$batch['id']}")->assertForbidden();
        $this->assertDatabaseHas('sludge_drying_batches', ['id' => $batch['id']]);
    }
}
