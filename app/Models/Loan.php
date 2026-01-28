<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;

class Loan extends Model
{
    use HasFactory;

    protected $fillable = [
        'card_id',
        'person_id',
        'loan_date',
        'expected_return_date',
        'return_date',
        'reason',
    ];

    protected $casts = [
        'loan_date' => 'date',
        'expected_return_date' => 'date',
        'return_date' => 'date',
    ];

    protected $appends = [
        'status',
    ];

    public function card(): BelongsTo
    {
        return $this->belongsTo(Card::class);
    }

    public function person(): BelongsTo
    {
        return $this->belongsTo(Person::class);
    }

    public function getStatusAttribute(): string
    {
        if ($this->return_date) {
            return 'RETURNED';
        }

        if ($this->isOverdue()) {
            return 'OVERDUE';
        }

        return 'ACTIVE';
    }

    public function isOverdue(): bool
    {
        if ($this->return_date) {
            return false;
        }

        if (! $this->expected_return_date) {
            return false;
        }

        return Carbon::parse($this->expected_return_date)->isBefore(today());
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->whereNull('return_date');
    }

    public function isReturned(): bool
    {
        return ! is_null($this->return_date);
    }

    public function markAsReturned(?string $date = null): void
    {
        $this->return_date = $date ? Carbon::parse($date)->toDateString() : now()->toDateString();
        $this->save();
    }
}
