<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Sludge released from a fermentation pit onto the sand drying bed in front of it.
 * A batch is "drying" until collected_on is set; releasing empties the pit.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sludge_drying_batches', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pond_id')->constrained('fermentation_ponds')->restrictOnDelete();
            $table->date('released_on')->index();
            $table->decimal('released_volume', 14, 3);
            $table->date('collected_on')->nullable()->index();
            $table->decimal('dried_weight', 14, 3)->nullable();
            $table->string('remark', 1000)->nullable();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sludge_drying_batches');
    }
};
