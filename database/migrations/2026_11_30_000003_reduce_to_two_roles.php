<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

/**
 * Collapse five roles into two:
 *   super-admin (ผู้แก้ไขข้อมูล) ← super-admin, admin, staff
 *   viewer      (ผู้ดูข้อมูล)    ← viewer, auditor
 */
return new class extends Migration
{
    private const MOVES = ['admin' => 'super-admin', 'staff' => 'super-admin', 'auditor' => 'viewer'];

    public function up(): void
    {
        $registrar = app(PermissionRegistrar::class);
        $registrar->forgetCachedPermissions();

        // Make sure every permission exists, even on a database that was never seeded.
        $modules = [
            'road-washings', 'waterway-cleanings', 'road-sweepings',
            'outsourced-cleanings', 'waste-collections', 'drain-cleanings',
            'septic-pumpings', 'septic-treatments', 'waste-management-projects',
            'cleaning-zones', 'waste-types', 'drain-work-types',
        ];
        foreach ($modules as $module) {
            foreach (['view', 'create', 'update', 'delete', 'export'] as $action) {
                Permission::findOrCreate("$module.$action", 'web');
            }
        }
        foreach (['users.view', 'users.create', 'users.update', 'users.disable', 'roles.view', 'roles.manage', 'audit-logs.view'] as $permission) {
            Permission::findOrCreate($permission, 'web');
        }

        $editor = Role::findOrCreate('super-admin', 'web');
        $viewer = Role::findOrCreate('viewer', 'web');

        DB::transaction(function () use ($editor, $viewer) {
            foreach (self::MOVES as $old => $new) {
                $oldRole = Role::where('name', $old)->where('guard_name', 'web')->first();
                if (! $oldRole) {
                    continue;
                }
                $target = $new === 'super-admin' ? $editor : $viewer;
                $userIds = DB::table('model_has_roles')->where('role_id', $oldRole->id)->pluck('model_id');
                foreach ($userIds as $id) {
                    $user = \App\Models\User::find($id);
                    $user?->syncRoles([$target]);
                }
                $oldRole->delete();
            }

            $editor->syncPermissions(Permission::where('guard_name', 'web')->get());
            $viewer->syncPermissions(Permission::where('guard_name', 'web')
                ->where(fn ($q) => $q->where('name', 'like', '%.view')->orWhere('name', 'like', '%.export'))
                ->whereNotIn('name', ['users.view', 'roles.view', 'audit-logs.view'])
                ->get());
        });

        $registrar->forgetCachedPermissions();
    }

    public function down(): void
    {
        // Old roles are recreated empty; original user assignments are not restored.
        foreach (array_keys(self::MOVES) as $old) {
            Role::findOrCreate($old, 'web');
        }
        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }
};
