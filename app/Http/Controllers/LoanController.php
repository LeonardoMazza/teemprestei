<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoanReturnRequest;
use App\Http\Requests\LoanStoreRequest;
use App\Models\Loan;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class LoanController extends Controller
{
    public function index(): JsonResponse
    {
        $loans = Loan::with(['card', 'person'])
            ->latest('loan_date')
            ->latest()
            ->get();

        return $this->success($loans, 'Lista de emprestimos.');
    }

    public function store(LoanStoreRequest $request): JsonResponse
    {
        $data = $request->validated();

        DB::beginTransaction();

        try {
            $openLoan = Loan::where('card_id', $data['card_id'])
                ->whereNull('return_date')
                ->lockForUpdate()
                ->exists();

            if ($openLoan) {
                DB::rollBack();

                return $this->error(
                    'Esta carta ja possui um emprestimo ativo ou atrasado.',
                    422,
                    ['card_id' => ['Carta ja emprestada.']],
                );
            }

            $loan = Loan::create($data);

            DB::commit();

            return $this->success(
                $loan->load(['card', 'person']),
                'Emprestimo criado.',
                201,
            );
        } catch (\Throwable $throwable) {
            DB::rollBack();

            throw $throwable;
        }
    }

    public function returnLoan(LoanReturnRequest $request, Loan $loan): JsonResponse
    {
        if ($loan->isReturned()) {
            return $this->error('Este emprestimo ja foi finalizado.', 422);
        }

        $loan->markAsReturned($request->input('return_date'));

        return $this->success(
            $loan->fresh(['card', 'person']),
            'Emprestimo marcado como devolvido.',
        );
    }
}
