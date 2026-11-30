<?php

namespace App\Support;

use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class DrainWorkTypePermissions
{
    public static function install(): void
    {
        foreach (['view', 'create', 'update', 'delete', 'export'] as $action) {
            Permission::findOrCreate('drain-work-types.'.$action, 'web');
        }
        foreach (['super-admin', 'viewer'] as $name) {
            $actions = match ($name) {
                'super-admin' => ['view', 'create', 'update', 'delete', 'export'],
                default => ['view', 'export'],
            };
            $role = Role::findOrCreate($name, 'web');
            $role->givePermissionTo(array_map(fn ($action) => 'drain-work-types.'.$action, $actions));
        }
        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }
}
