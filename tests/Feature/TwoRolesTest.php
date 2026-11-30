<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\ReferenceDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;
use Tests\TestCase;

class TwoRolesTest extends TestCase
{
    use RefreshDatabase;

    private function login(User $user): void
    {
        $this->withSession(['auth_version' => $user->auth_version ?? 0])->actingAs($user, 'web');
    }

    private function make(string $role): User
    {
        $user = User::factory()->create(['username' => $role.'_'.bin2hex(random_bytes(3)), 'is_active' => true]);
        $user->assignRole($role);

        return $user;
    }

    public function test_seeder_creates_exactly_editor_and_viewer(): void
    {
        $this->seed(ReferenceDataSeeder::class);
        $this->assertEqualsCanonicalizing(['super-admin', 'viewer'], Role::pluck('name')->all());

        $this->login($this->make('super-admin'));
        $roles = $this->getJson('/api/roles')->assertOk()->json('data');
        $this->assertSame(['super-admin', 'viewer'], array_column($roles, 'name'));
        $this->assertSame(['ผู้แก้ไขข้อมูล', 'ผู้ดูข้อมูล'], array_column($roles, 'display_name'));
    }

    public function test_viewer_can_view_and_export_only(): void
    {
        $this->seed(ReferenceDataSeeder::class);
        $viewer = $this->make('viewer');
        $this->login($viewer);
        $body = ['service_date' => '2026-10-02', 'service_users_count' => 9, 'volume' => 13.5, 'fee_amount' => 6750];

        $this->getJson('/api/activities/septic-pumpings')->assertOk();
        $this->get('/api/activities/septic-pumpings/export')->assertOk();
        $this->getJson('/api/reports/septic-pumpings?month=2026-10')->assertOk();
        $this->postJson('/api/activities/septic-pumpings', $body)->assertForbidden();
        $this->getJson('/api/users')->assertForbidden();
        $this->getJson('/api/audit-logs')->assertForbidden();
        $this->assertTrue($viewer->can('drain-work-types.view'));
        $this->assertFalse($viewer->can('drain-work-types.create'));
    }

    public function test_editor_can_add_edit_delete_and_manage_users(): void
    {
        $this->seed(ReferenceDataSeeder::class);
        $this->login($this->make('super-admin'));
        $body = ['service_date' => '2026-10-02', 'service_users_count' => 9, 'volume' => 13.5, 'fee_amount' => 6750];

        $id = $this->postJson('/api/activities/septic-pumpings', $body)->assertCreated()->json('data.id');
        $this->putJson('/api/activities/septic-pumpings/'.$id, [...$body, 'volume' => 14])->assertOk();
        $this->deleteJson('/api/activities/septic-pumpings/'.$id)->assertOk();
        $this->postJson('/api/users', ['name' => 'ผู้ดู', 'username' => 'new.viewer', 'password' => 'Pass1234', 'role' => 'viewer'])->assertCreated();
        $this->postJson('/api/users', ['name' => 'เก่า', 'username' => 'old.staff', 'password' => 'Pass1234', 'role' => 'staff'])->assertUnprocessable();
    }

    public function test_migration_moves_old_roles_and_removes_them(): void
    {
        $this->seed(ReferenceDataSeeder::class);
        foreach (['admin', 'staff', 'auditor'] as $old) {
            Role::findOrCreate($old, 'web');
        }
        $admin = $this->make('admin');
        $staff = $this->make('staff');
        $auditor = $this->make('auditor');
        $viewer = $this->make('viewer');

        // Simulate a database that was never seeded with permissions.
        \Spatie\Permission\Models\Permission::query()->delete();
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        $migration = require database_path('migrations/2026_11_30_000003_reduce_to_two_roles.php');
        $migration->up();
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        $this->assertEqualsCanonicalizing(['super-admin', 'viewer'], Role::pluck('name')->all());
        $this->assertSame(['super-admin'], $admin->fresh()->getRoleNames()->all());
        $this->assertSame(['super-admin'], $staff->fresh()->getRoleNames()->all());
        $this->assertSame(['viewer'], $auditor->fresh()->getRoleNames()->all());
        $this->assertSame(['viewer'], $viewer->fresh()->getRoleNames()->all());
        $this->assertTrue($viewer->fresh()->can('septic-pumpings.export'));
        $this->assertFalse($viewer->fresh()->can('septic-pumpings.create'));
    }
}
