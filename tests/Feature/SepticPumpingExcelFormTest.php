<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\ReferenceDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SepticPumpingExcelFormTest extends TestCase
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

    private function body(): array
    {
        return ['service_date' => '2026-10-02', 'service_users_count' => 9, 'volume' => 13.5, 'fee_amount' => 6750];
    }

    public function test_end_date_is_no_longer_stored_and_legacy_value_is_untouched(): void
    {
        $id = $this->postJson('/api/activities/septic-pumpings', [...$this->body(), 'end_date' => '2026-12-31'])->assertCreated()->json('data.id');
        $this->assertDatabaseHas('septic_pumpings', ['id' => $id, 'end_date' => null, 'remark' => null]);

        $legacy = \Illuminate\Support\Facades\DB::table('septic_pumpings')->insertGetId([...$this->body(), 'service_date' => '2026-08-01', 'end_date' => '2026-08-31']);
        $this->putJson('/api/activities/septic-pumpings/'.$legacy, [...$this->body(), 'service_date' => '2026-08-01'])->assertOk();
        $this->assertDatabaseHas('septic_pumpings', ['id' => $legacy, 'service_date' => '2026-08-01', 'end_date' => '2026-08-31']);
    }

    public function test_remark_is_optional_saved_searchable_and_limited(): void
    {
        $id = $this->postJson('/api/activities/septic-pumpings', [...$this->body(), 'remark' => 'รถเสีย 1 คัน'])->assertCreated()->json('data.id');
        $this->getJson('/api/activities/septic-pumpings/'.$id)->assertOk()->assertJsonPath('data.remark', 'รถเสีย 1 คัน');
        $this->getJson('/api/activities/septic-pumpings?q=รถเสีย')->assertOk()->assertJsonPath('meta.total', 1);
        $this->postJson('/api/activities/septic-pumpings', [...$this->body(), 'remark' => ''])->assertCreated();
        $this->postJson('/api/activities/septic-pumpings', [...$this->body(), 'remark' => str_repeat('ก', 1001)])
            ->assertUnprocessable()->assertJsonValidationErrors('remark');
    }

    public function test_required_numbers_still_enforced(): void
    {
        foreach (['service_users_count', 'volume', 'fee_amount'] as $field) {
            $this->postJson('/api/activities/septic-pumpings', array_diff_key($this->body(), [$field => true]))
                ->assertUnprocessable()->assertJsonValidationErrors($field);
        }
    }
}
