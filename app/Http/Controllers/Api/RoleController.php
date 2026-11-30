<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    public const ROLE_METADATA = [
        'super-admin' => [
            'display_name' => 'ผู้แก้ไขข้อมูล',
            'label' => 'ผู้แก้ไขข้อมูล',
            'description' => 'ดู เพิ่ม แก้ไข ลบข้อมูล และจัดการผู้ใช้งาน',
        ],
        'viewer' => [
            'display_name' => 'ผู้ดูข้อมูล',
            'label' => 'ผู้ดูข้อมูล',
            'description' => 'ดูข้อมูลและดาวน์โหลดรายงานได้อย่างเดียว',
        ],
    ];

    /**
     * Display a listing of available system roles.
     */
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        if (! $user || (! $user->hasRole('super-admin') && ! $user->hasRole('admin') && ! $user->can('roles.view') && ! $user->can('users.view'))) {
            abort(403, 'ไม่มีสิทธิ์เข้าถึงรายการบทบาทผู้ใช้งาน');
        }

        $roles = Role::where('guard_name', 'web')->orderBy('id')->get()->map(function ($role) {
            $meta = self::ROLE_METADATA[$role->name] ?? [];

            return [
                'id' => $role->id,
                'name' => $role->name,
                'label' => $meta['label'] ?? $role->name,
                'display_name' => $meta['display_name'] ?? $role->name,
                'description' => $meta['description'] ?? '',
            ];
        });

        return response()->json([
            'data' => $roles->values()->all(),
        ]);
    }
}
