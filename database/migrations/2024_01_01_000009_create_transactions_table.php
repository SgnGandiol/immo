<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('agency_id')->constrained('agencies')->onDelete('cascade');
            $table->foreignId('property_id')->nullable()->constrained('properties')->onDelete('set null');
            $table->foreignId('lead_id')->nullable()->constrained('leads')->onDelete('set null');
            $table->foreignId('agent_id')->nullable()->constrained('users')->onDelete('set null');
            $table->enum('type', ['sale', 'rental', 'commission', 'expense', 'refund'])->default('sale');
            $table->string('description');
            $table->decimal('amount', 15, 2);
            $table->string('currency')->default('EUR');
            $table->enum('status', ['pending', 'completed', 'cancelled'])->default('pending');
            $table->date('transaction_date');
            $table->decimal('commission_rate', 5, 2)->nullable(); // Pourcentage de commission
            $table->decimal('commission_amount', 15, 2)->nullable();
            $table->string('payment_method')->nullable(); // Virement, chèque, etc.
            $table->string('reference')->nullable(); // Numéro de contrat, facture, etc.
            $table->json('metadata')->nullable();
            $table->timestamps();
            
            $table->index('agency_id');
            $table->index('agent_id');
            $table->index('transaction_date');
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
