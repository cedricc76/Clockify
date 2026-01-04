<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('attendances', function (Blueprint $table) {
            $table->id();

            // Data user saat event
            $table->string('name');
            $table->string('email')->index();

            // 1 = clock-in, 0 = clock-out
            $table->tinyInteger('status')->index();

            // Waktu event
            $table->date('date')->index();
            $table->time('time');

            // Snapshot organisasi saat event
            $table->foreignId('division_id')->nullable()->constrained()->nullOnDelete();
            $table->string('division_name')->nullable();
            $table->foreignId('position_id')->nullable()->constrained()->nullOnDelete();
            $table->string('position_name')->nullable();

            // TIDAK ada timestamps
        });
    }

    public function down(): void {
        Schema::dropIfExists('attendances');
    }
};
