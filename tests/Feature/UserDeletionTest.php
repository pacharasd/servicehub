<?php

namespace Tests\Feature;

use App\Models\AuditLog;
use App\Models\User;
use Database\Seeders\ReferenceDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class UserDeletionTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ReferenceDataSeeder::class);

        if (DB::getDriverName() === 'sqlite') {
            DB::statement('PRAGMA foreign_keys = ON;');
        }
    }

    private function userWithRole(string $role): User
    {
        $user = User::factory()->create([
            'username' => $role.'_'.bin2hex(random_bytes(4)),
            'is_active' => true,
            'auth_version' => 0,
        ]);
        $user->assignRole(Role::findOrCreate($role, 'web'));

        return $user;
    }

    private function addWashing(User $user, array $extra = []): int
    {
        $zone = DB::table('cleaning_zones')->value('id')
            ?? DB::table('cleaning_zones')->insertGetId(['name' => 'โซนทดสอบ', 'created_at' => now(), 'updated_at' => now()]);

        return DB::table('road_washings')->insertGetId(array_merge([
            'service_date' => now()->toDateString(),
            'cleaning_zone_id' => $zone,
            'location' => 'ถนนทดสอบ',
            'distance_km' => 1.5,
            'created_by' => $user->id,
            'updated_by' => $user->id,
            'created_at' => now(),
            'updated_at' => now(),
        ], $extra));
    }

    public function test_deleting_user_nulls_activity_authorship(): void
    {
        $user = $this->userWithRole('staff');
        $live = $this->addWashing($user);
        $trashed = $this->addWashing($user, ['deleted_at' => now()]);

        $user->delete();

        foreach ([$live, $trashed] as $id) {
            $row = DB::table('road_washings')->find($id);
            $this->assertNotNull($row);
            $this->assertNull($row->created_by);
            $this->assertNull($row->updated_by);
        }
    }

    public function test_admin_deletes_user(): void
    {
        $admin = $this->userWithRole('super-admin');
        $target = $this->userWithRole('staff');
        $this->addWashing($target);
        DB::table('sessions')->insert(['id' => 'sess-x', 'user_id' => $target->id, 'payload' => '', 'last_activity' => time()]);

        $this->withSession(['auth_version' => 0])->actingAs($admin, 'web')->deleteJson('/api/users/'.$target->id)
            ->assertOk()->assertJson(['message' => 'ลบบัญชีผู้ใช้เรียบร้อยแล้ว']);

        $this->assertDatabaseMissing('users', ['id' => $target->id]);
        $this->assertDatabaseMissing('sessions', ['user_id' => $target->id]);
        $log = AuditLog::where('action', 'user.deleted')->first();
        $this->assertNotNull($log);
        $this->assertSame($target->username, $log->before['username']);
        $this->assertSame($admin->id, $log->actor_id);
    }

    public function test_cannot_delete_self(): void
    {
        $admin = $this->userWithRole('super-admin');
        $this->userWithRole('super-admin');

        $this->withSession(['auth_version' => 0])->actingAs($admin, 'web')->deleteJson('/api/users/'.$admin->id)
            ->assertStatus(422)->assertJsonFragment(['ไม่สามารถลบบัญชีของตนเองได้']);
        $this->assertDatabaseHas('users', ['id' => $admin->id]);
    }

    public function test_cannot_delete_last_administrator(): void
    {
        $operator = $this->userWithRole('staff');
        $operator->givePermissionTo(\Spatie\Permission\Models\Permission::findOrCreate('users.disable', 'web'));
        $sole = $this->userWithRole('admin');
        User::role(['super-admin', 'admin'])->whereKeyNot($sole->id)->get()->each->delete();

        $this->withSession(['auth_version' => 0])->actingAs($operator->fresh(), 'web')->deleteJson('/api/users/'.$sole->id)
            ->assertStatus(422)->assertJsonFragment(['ไม่สามารถลบผู้ดูแลระบบคนสุดท้ายได้']);
        $this->assertDatabaseHas('users', ['id' => $sole->id]);
    }

    public function test_staff_cannot_delete(): void
    {
        $staff = $this->userWithRole('staff');
        $target = $this->userWithRole('staff');

        $this->withSession(['auth_version' => 0])->actingAs($staff, 'web')->deleteJson('/api/users/'.$target->id)->assertForbidden();
        $this->assertDatabaseHas('users', ['id' => $target->id]);
    }

    public function test_missing_user_returns_404(): void
    {
        $admin = $this->userWithRole('super-admin');
        $this->withSession(['auth_version' => 0])->actingAs($admin, 'web')->deleteJson('/api/users/999999')->assertNotFound();
    }
}
