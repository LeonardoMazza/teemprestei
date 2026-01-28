<?php

namespace App\Http\Requests;

use App\Models\Loan;
use Illuminate\Validation\Validator;

class LoanStoreRequest extends ApiRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'card_id' => ['required', 'exists:cards,id'],
            'person_id' => ['required', 'exists:people,id'],
            'loan_date' => ['required', 'date'],
            'expected_return_date' => ['nullable', 'date', 'after_or_equal:loan_date'],
            'reason' => ['nullable', 'string', 'max:255'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            if ($this->hasActiveLoan()) {
                $validator->errors()->add('card_id', 'Esta carta ja possui um emprestimo ativo ou atrasado.');
            }
        });
    }

    private function hasActiveLoan(): bool
    {
        if (! $this->filled('card_id')) {
            return false;
        }

        return Loan::where('card_id', $this->input('card_id'))
            ->whereNull('return_date')
            ->exists();
    }
}
