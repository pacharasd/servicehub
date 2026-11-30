<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const TABLES = [
        'road_washings', 'waterway_cleanings', 'road_sweepings',
        'outsourced_cleanings', 'waste_collections', 'drain_cleanings',
        'septic_pumpings', 'septic_treatments', 'waste_management_projects',
    ];

    public function up(): void
    {
        $this->rebuild(fn ($foreign) => $foreign->nullOnDelete());
    }

    public function down(): void
    {
        $this->rebuild(fn ($foreign) => $foreign->restrictOnDelete());
    }

    private function rebuild(callable $onDelete): void
    {
        foreach (self::TABLES as $name) {
            Schema::table($name, function (Blueprint $table) {
                $table->dropForeign(['created_by']);
                $table->dropForeign(['updated_by']);
            });
            Schema::table($name, function (Blueprint $table) use ($onDelete) {
                $onDelete($table->foreign('created_by')->references('id')->on('users'));
                $onDelete($table->foreign('updated_by')->references('id')->on('users'));
            });
        }
    }
};
