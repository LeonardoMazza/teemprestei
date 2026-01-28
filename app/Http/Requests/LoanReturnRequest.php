<?php

namespace App\Http\Requests;

class LoanReturnRequest extends ApiRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'return_date' => ['nullable', 'date'],
        ];
    }
}
