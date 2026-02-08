<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lead_activities', function (Blueprint $table) {
            $table->id();
            $table->foreignId('lead_id')->constrained('leads')->onDelete('cascade');
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->enum('type', ['call', 'email', 'sms', 'meeting', 'note', 'visit'])->default('note');
            $table->string('title');
            $table->longText('description')->nullable();
            $table->dateTime('activity_date')->nullable();
            $table->string('duration')->nullable(); // Pour les appels/réunions
            $table->json('metadata')->nullable(); // Données supplémentaires
            $table->timestamps();
            
            $table->index('lead_id');
            $table->index('user_id');
            $table->index('activity_date');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lead_activities');
    }
};
