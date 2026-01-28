<?php

namespace App\Http\Controllers;

use App\Http\Requests\CardRequest;
use App\Models\Card;
use Illuminate\Http\JsonResponse;

class CardController extends Controller
{
    public function index(): JsonResponse
    {
        $cards = Card::withCount('activeLoans')->get();

        return $this->success($cards, 'Lista de cartas.');
    }

    public function store(CardRequest $request): JsonResponse
    {
        $card = Card::create($request->validated());

        return $this->success($card, 'Carta criada com sucesso.', 201);
    }

    public function update(CardRequest $request, Card $card): JsonResponse
    {
        $card->update($request->validated());

        return $this->success($card, 'Carta atualizada.');
    }

    public function destroy(Card $card): JsonResponse
    {
        if ($card->activeLoans()->exists()) {
            return $this->error(
                'Nao e possivel excluir uma carta com emprestimos ativos.',
                422,
                ['card' => ['Carta possui emprestimo ativo.']],
            );
        }

        if ($card->loans()->exists()) {
            return $this->error(
                'Nao e possivel excluir uma carta que possui historico de emprestimos.',
                422,
                ['card' => ['Carta possui historico de emprestimos.']],
            );
        }

        $card->delete();

        return $this->success(null, 'Carta removida.');
    }
}
