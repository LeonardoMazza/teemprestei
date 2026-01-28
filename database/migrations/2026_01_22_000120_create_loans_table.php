<?php

use App\Models\Card;
use App\Models\Person;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('loans', function (Blueprint $table): void {
            $table->id();
            $table->foreignIdFor(Card::class)
                ->constrained()
                ->restrictOnDelete()
                ->cascadeOnUpdate();
            $table->foreignIdFor(Person::class)
                ->constrained()
                ->restrictOnDelete()
                ->cascadeOnUpdate();
            $table->date('loan_date');
            $table->date('expected_return_date')->nullable();
            $table->date('return_date')->nullable();
            $table->string('reason')->nullable();
            $table->timestamps();

            $table->index(['card_id', 'return_date']);
            $table->index(['person_id', 'return_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('loans');
    }
};

