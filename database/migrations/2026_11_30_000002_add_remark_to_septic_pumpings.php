<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('septic_pumpings', 'remark')) {
            Schema::table('septic_pumpings', fn (Blueprint $table) => $table->string('remark', 1000)->nullable());
        }
        Schema::table('septic_pumpings', fn (Blueprint $table) => $table->date('end_date')->nullable()->change());
    }

    public function down(): void
    {
        DB::table('septic_pumpings')->whereNull('end_date')->update(['end_date' => DB::raw('service_date')]);
        Schema::table('septic_pumpings', fn (Blueprint $table) => $table->date('end_date')->nullable(false)->change());
        Schema::table('septic_pumpings', fn (Blueprint $table) => $table->dropColumn('remark'));
    }
};
