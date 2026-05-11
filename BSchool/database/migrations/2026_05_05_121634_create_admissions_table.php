<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('admissions', function (Blueprint $table) {
            $table->id();
            $table->string('student_first_name');
            $table->string('student_last_name');
            $table->date('dob');
            $table->string('gender');
            $table->string('class');
            $table->string('school');
            $table->string('religion');
            $table->string('parent_first_name');
            $table->string('parent_last_name');
            $table->string('phone');
            $table->string('email');
            $table->string('nin');
            $table->text('address');
            $table->string('passport_photo');
            $table->timestamp('submitted_at')->useCurrent();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('admissions');
    }
};
