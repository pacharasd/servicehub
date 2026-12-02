<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\ReferenceDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

/**
 * End-to-end: one pit through the whole septic-pumping workflow, in order —
 * pumping records (create, top up, move, delete) → fermentation count past 28 days →
 * release to the sand bed → refill → collect dried sludge → septic-treatment record → report.
 */
class SepticPumpingFlowTest extends TestCase
{
    use RefreshDatabase;

    private User $editor;

    private User $viewer;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ReferenceDataSeeder::class);
        $this->editor = User::factory()->create();
        $this->editor->assignRole('super-admin');
        $this->viewer = User::factory()->create();
        $this->viewer->assignRole('viewer');
        Carbon::setTestNow('2026-12-02 10:00:00');
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    private function as(User $user): static
    {
        return $this->withSession(['auth_version' => $user->auth_version ?? 0])->actingAs($user);
    }

    private function pond(int $n): int
    {
        return DB::table('fermentation_ponds')->where('name', "บ่อ {$n}")->value('id');
    }

    private function pit(int $n): array
    {
        return collect($this->getJson('/api/ponds')->assertOk()->json('data'))->firstWhere('number', $n);
    }

    private function body(array $overrides = []): array
    {
        return [...['service_date' => '2026-10-01', 'service_users_count' => 6, 'volume' => 12, 'fee_amount' => 3000, 'pond_id' => $this->pond(3), 'remark' => 'ทดสอบ'], ...$overrides];
    }

    public function test_full_workflow_from_pumping_to_treatment(): void
    {
        // Viewer can read but not record.
        $this->as($this->viewer)->postJson('/api/activities/septic-pumpings', $this->body())->assertForbidden();
        $this->as($this->viewer)->getJson('/api/ponds')->assertOk();

        // 1. Editor records the first pumping into pit 3 on 1 Oct. Pit 3 now holds sludge, so the
        //    10 Oct pumping cannot go there and goes into pit 4 instead.
        $this->as($this->editor);
        $first = $this->postJson('/api/activities/septic-pumpings', $this->body())->assertCreated()->json('data.id');
        $this->postJson('/api/activities/septic-pumpings', $this->body(['service_date' => '2026-10-10', 'volume' => 3.5, 'fee_amount' => 500]))
            ->assertUnprocessable()->assertJsonValidationErrors('pond_id');
        $second = $this->postJson('/api/activities/septic-pumpings', $this->body(['service_date' => '2026-10-10', 'volume' => 3.5, 'fee_amount' => 500, 'pond_id' => $this->pond(4)]))->assertCreated()->json('data.id');

        $pit = $this->pit(3);
        $this->assertSame('ready', $pit['status']);
        $this->assertSame('2026-10-01', $pit['cycle_start']);
        $this->assertSame('2026-10-29', $pit['ready_on']);
        $this->assertSame(1, $pit['fills']);
        $this->assertEquals(12, $pit['volume']);
        // Count keeps running past 28 days: 1 Oct → 2 Dec is day 63, 34 days overdue.
        $this->assertSame(63, $pit['cycle_day']);
        $this->assertSame(34, $pit['days_overdue']);
        $this->assertSame(0, $pit['days_left']);

        // 2. The list shows the pit name, and sums cover the filtered records.
        $list = $this->getJson('/api/activities/septic-pumpings?from=2026-10-01&to=2026-10-31')->assertOk();
        $this->assertSame(2, $list->json('meta.total'));
        $this->assertEquals(15.5, $list->json('meta.sums.volume'));
        $this->assertEquals(3500, $list->json('meta.sums.fee_amount'));
        $this->assertEquals(12, $list->json('meta.sums.service_users_count'));
        $this->assertSame($this->pond(3), (int) collect($list->json('data'))->firstWhere('id', $first)['pond_id']);

        // 3. The second record cannot move into occupied pit 3, but can move to empty pit 5.
        $moved = $this->body(['service_date' => '2026-10-10', 'volume' => 3.5, 'fee_amount' => 500]);
        $this->putJson("/api/activities/septic-pumpings/{$second}", $moved)->assertUnprocessable()->assertJsonValidationErrors('pond_id');
        $this->putJson("/api/activities/septic-pumpings/{$second}", [...$moved, 'pond_id' => $this->pond(5)])->assertOk();
        $this->assertSame('empty', $this->pit(4)['status']);
        $this->assertSame('2026-10-10', $this->pit(5)['cycle_start']);

        // 4. Deleting that record empties pit 5 again.
        $this->deleteJson("/api/activities/septic-pumpings/{$second}")->assertOk();
        $this->assertSame('empty', $this->pit(5)['status']);
        $this->assertNull($this->pit(5)['cycle_day']);

        // 5. Bad input is rejected.
        $this->postJson('/api/activities/septic-pumpings', $this->body(['volume' => -1]))->assertUnprocessable()->assertJsonValidationErrors('volume');
        $this->postJson('/api/activities/septic-pumpings', $this->body(['pond_id' => 999999]))->assertUnprocessable()->assertJsonValidationErrors('pond_id');
        $this->postJson('/api/activities/septic-pumpings', $this->body(['service_date' => null]))->assertUnprocessable()->assertJsonValidationErrors('service_date');

        // 6. Release pit 3 to its sand bed on 1 Dec: pit empties, bed counts drying days.
        $this->as($this->viewer)->postJson("/api/ponds/{$this->pond(3)}/release", ['released_on' => '2026-12-01', 'released_volume' => 12])->assertForbidden();
        $batch = $this->as($this->editor)->postJson("/api/ponds/{$this->pond(3)}/release", ['released_on' => '2026-12-01', 'released_volume' => 12])->assertCreated()->json('data.id');
        $pit = $this->pit(3);
        $this->assertSame('empty', $pit['status']);
        $this->assertSame('drying', $pit['bed']['status']);
        $this->assertSame(1, $pit['bed']['drying_days']);
        // A second release while the bed is still drying is refused.
        $this->postJson("/api/ponds/{$this->pond(3)}/release", ['released_on' => '2026-12-02', 'released_volume' => 1])->assertUnprocessable();

        // 7. A same-day refill after the release starts a new cycle at day 1.
        $this->postJson('/api/activities/septic-pumpings', $this->body(['service_date' => '2026-12-02', 'volume' => 8]))->assertCreated();
        $pit = $this->pit(3);
        $this->assertSame('fermenting', $pit['status']);
        $this->assertSame('2026-12-02', $pit['cycle_start']);
        $this->assertSame(1, $pit['cycle_day']);
        $this->assertSame(28, $pit['days_left']);
        $this->assertSame(0, $pit['days_overdue']);
        $this->assertSame('drying', $pit['bed']['status']);

        // 8. Collect the dried sludge: bed frees up and keeps the history.
        $this->postJson("/api/ponds/batches/{$batch}/collect", ['collected_on' => '2026-11-30', 'dried_weight' => 400])->assertUnprocessable();
        $this->postJson("/api/ponds/batches/{$batch}/collect", ['collected_on' => '2026-12-02', 'dried_weight' => 412.5])->assertOk();
        $bed = $this->pit(3)['bed'];
        $this->assertSame('empty', $bed['status']);
        $this->assertSame('2026-12-02', $bed['last_collected_on']);
        $this->assertSame(1, $bed['last_drying_days']);
        $this->assertEquals(412.5, $bed['last_dried_weight']);

        // 9. The prefilled septic-treatment form saves once staff add the two fields the
        //    batch cannot know (fertilizer remaining, microbial note).
        $prefill = ['service_date' => '2026-12-01', 'end_date' => '2026-12-02', 'treated_volume' => 12, 'sludge_quantity' => 412.5];
        $this->postJson('/api/activities/septic-treatments', $prefill)->assertUnprocessable()->assertJsonValidationErrors(['fertilizer_remaining', 'microbial_note']);
        $this->postJson('/api/activities/septic-treatments', [...$prefill, 'fertilizer_remaining' => 400, 'microbial_note' => 'EM 20 ลิตร'])->assertCreated();
        $this->getJson('/api/activities/septic-treatments')->assertOk()->assertJsonPath('meta.total', 1);

        // 10. Reports and dashboard include the pumping work.
        $this->getJson('/api/reports/septic-pumpings?from=2026-10-01&to=2026-12-31')->assertOk();
        $this->get('/api/reports/septic-pumpings/export?from=2026-10-01&to=2026-12-31')->assertOk();
        $this->getJson('/api/dashboard')->assertOk();
    }
}
