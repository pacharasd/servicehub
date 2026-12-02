<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\ReferenceDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

/**
 * One fill per pit per cycle: a pit holding sludge (fermenting or finished) takes no new
 * pumping until it is released to its sand bed.
 */
class PondOccupancyTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ReferenceDataSeeder::class);
        $user = User::factory()->create();
        $user->assignRole('super-admin');
        $this->withSession(['auth_version' => $user->auth_version ?? 0])->actingAs($user);
        Carbon::setTestNow('2026-12-02 10:00:00');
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

    private function body(string $date, int $pond, array $extra = []): array
    {
        return ['service_date' => $date, 'service_users_count' => 5, 'volume' => 10, 'fee_amount' => 1000, 'pond_id' => $pond, ...$extra];
    }

    private function pump(string $date, int $pond)
    {
        $this->travel(1)->minutes(); // every save happens after the previous one
        return $this->postJson('/api/activities/septic-pumpings', $this->body($date, $pond));
    }

    private function release(int $pond, string $date): int
    {
        $this->travel(1)->minutes();
        return $this->postJson("/api/ponds/{$pond}/release", ['released_on' => $date, 'released_volume' => 10])->assertCreated()->json('data.id');
    }

    public function test_a_pit_holding_sludge_cannot_be_filled_again(): void
    {
        $this->pump('2026-11-20', $this->pond(5))->assertCreated();
        $error = $this->pump('2026-11-25', $this->pond(5))->assertUnprocessable()->json('errors.pond_id.0');
        $this->assertStringContainsString('บ่อ 5', $error);
        $this->assertStringContainsString('20 พ.ย. 2569', $error);
        $this->assertStringContainsString('ปล่อยลงลานทราย', $error);

        // A finished pit (past 28 days) is still occupied until it is released.
        $this->pump('2026-10-01', $this->pond(6))->assertCreated();
        $this->pump('2026-12-01', $this->pond(6))->assertUnprocessable()->assertJsonValidationErrors('pond_id');

        // No pit chosen is still fine.
        $this->postJson('/api/activities/septic-pumpings', $this->body('2026-12-01', $this->pond(1), ['pond_id' => null]))->assertCreated();
        $this->assertSame(1, DB::table('septic_pumpings')->where('pond_id', $this->pond(5))->count());
    }

    public function test_a_pit_takes_a_new_fill_after_its_release(): void
    {
        $this->pump('2026-10-01', $this->pond(7))->assertCreated();
        $this->release($this->pond(7), '2026-11-01');
        // Same day as the release, recorded after it: the new cycle.
        $this->pump('2026-11-01', $this->pond(7))->assertCreated();
        $this->pump('2026-11-05', $this->pond(7))->assertUnprocessable()->assertJsonValidationErrors('pond_id');
    }

    public function test_a_backdated_fill_into_an_occupied_period_is_rejected(): void
    {
        $this->pump('2026-11-10', $this->pond(8))->assertCreated();
        $this->release($this->pond(8), '2026-11-30');
        // 1 Oct would join the cycle released on 30 Nov, which already had its fill.
        $this->pump('2026-10-01', $this->pond(8))->assertUnprocessable()->assertJsonValidationErrors('pond_id');
        $this->pump('2026-12-01', $this->pond(8))->assertCreated();
    }

    public function test_editing_a_record_keeps_its_own_pit_but_cannot_move_into_an_occupied_one(): void
    {
        $id = $this->pump('2026-11-20', $this->pond(9))->assertCreated()->json('data.id');
        $this->pump('2026-11-15', $this->pond(10))->assertCreated();

        $this->putJson("/api/activities/septic-pumpings/{$id}", $this->body('2026-11-20', $this->pond(9), ['fee_amount' => 1500, 'remark' => 'แก้ยอด']))->assertOk();
        $this->putJson("/api/activities/septic-pumpings/{$id}", $this->body('2026-11-21', $this->pond(9)))->assertOk();
        $this->putJson("/api/activities/septic-pumpings/{$id}", $this->body('2026-11-21', $this->pond(10)))->assertUnprocessable()->assertJsonValidationErrors('pond_id');
    }

    public function test_legacy_duplicates_can_still_be_edited_in_place(): void
    {
        $now = now();
        $ids = collect(['2026-11-01', '2026-11-05'])->map(fn ($date) => DB::table('septic_pumpings')->insertGetId([
            'service_date' => $date, 'service_users_count' => 5, 'volume' => 10, 'fee_amount' => 1000, 'pond_id' => $this->pond(11), 'created_at' => $now, 'updated_at' => $now,
        ]));

        $this->putJson("/api/activities/septic-pumpings/{$ids[1]}", $this->body('2026-11-05', $this->pond(11), ['remark' => 'แก้หมายเหตุ']))->assertOk();
        $this->putJson("/api/activities/septic-pumpings/{$ids[1]}", $this->body('2026-11-06', $this->pond(11)))->assertUnprocessable()->assertJsonValidationErrors('pond_id');
    }

    public function test_a_release_cannot_be_cancelled_once_the_pit_is_refilled(): void
    {
        $this->pump('2026-10-01', $this->pond(12))->assertCreated();
        $batch = $this->release($this->pond(12), '2026-11-01');
        $refill = $this->pump('2026-11-02', $this->pond(12))->assertCreated()->json('data.id');

        $error = $this->deleteJson("/api/ponds/batches/{$batch}")->assertUnprocessable()->json('errors.batch.0');
        $this->assertStringContainsString('2 พ.ย. 2569', $error);
        $this->assertDatabaseHas('sludge_drying_batches', ['id' => $batch]);

        // Once the refill is removed, the cancel goes through.
        $this->deleteJson("/api/activities/septic-pumpings/{$refill}")->assertOk();
        $this->deleteJson("/api/ponds/batches/{$batch}")->assertOk();
    }

    public function test_availability_lists_every_pit_for_a_date(): void
    {
        $id = $this->pump('2026-11-20', $this->pond(5))->assertCreated()->json('data.id');

        $data = collect($this->getJson('/api/ponds/availability?date=2026-12-02')->assertOk()->json('data'))->keyBy('id');
        $this->assertCount(31, $data);
        $this->assertFalse($data[$this->pond(5)]['available']);
        $this->assertSame('2026-11-20', $data[$this->pond(5)]['conflict_date']);
        $this->assertTrue($data[$this->pond(1)]['available']);
        $this->assertNull($data[$this->pond(1)]['conflict_date']);

        // Editing the record itself: its own pit is free for it.
        $data = collect($this->getJson("/api/ponds/availability?date=2026-12-02&except={$id}")->assertOk()->json('data'))->keyBy('id');
        $this->assertTrue($data[$this->pond(5)]['available']);

        $this->getJson('/api/ponds/availability?date=bad')->assertUnprocessable()->assertJsonValidationErrors('date');
    }
}
