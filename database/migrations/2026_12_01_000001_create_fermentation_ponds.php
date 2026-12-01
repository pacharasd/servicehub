<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

/**
 * 31 septic fermentation pits (บ่อหมักสิ่งปฏิกูล): row 1 = pits 1-16, row 2 = pits 17-31,
 * each with a sand drying bed below it. A pit ferments for 28 days from its first fill.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('fermentation_ponds', function (Blueprint $table) {
            $table->id();
            $table->string('code', 50)->unique();
            $table->string('name', 255)->unique();
            $table->unsignedTinyInteger('row_number');
            $table->unsignedTinyInteger('position');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        $now = now();
        for ($n = 1; $n <= 31; $n++) {
            DB::table('fermentation_ponds')->insert([
                'code' => sprintf('POND-%02d', $n),
                'name' => "บ่อ {$n}",
                'row_number' => $n <= 16 ? 1 : 2,
                'position' => $n <= 16 ? $n : $n - 16,
                'is_active' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        Schema::table('septic_pumpings', function (Blueprint $table) {
            $table->foreignId('pond_id')->nullable()->after('fee_amount')->constrained('fermentation_ponds')->restrictOnDelete();
        });

        // Editors manage the pit list; viewers may see and export it.
        foreach (['view', 'create', 'update', 'delete', 'export'] as $action) {
            Permission::findOrCreate('fermentation-ponds.'.$action, 'web');
        }
        Role::findOrCreate('super-admin', 'web')->givePermissionTo(Permission::where('name', 'like', 'fermentation-ponds.%')->get());
        Role::findOrCreate('viewer', 'web')->givePermissionTo(['fermentation-ponds.view', 'fermentation-ponds.export']);
        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }

    public function down(): void
    {
        Schema::table('septic_pumpings', function (Blueprint $table) {
            $table->dropConstrainedForeignId('pond_id');
        });
        Schema::dropIfExists('fermentation_ponds');
    }
};
