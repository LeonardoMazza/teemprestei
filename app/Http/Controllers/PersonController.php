<?php

namespace App\Http\Controllers;

use App\Http\Requests\PersonRequest;
use App\Models\Person;
use Illuminate\Http\JsonResponse;

class PersonController extends Controller
{
    public function index(): JsonResponse
    {
        $people = Person::withCount('activeLoans')->get();

        return $this->success($people, 'Lista de pessoas.');
    }

    public function store(PersonRequest $request): JsonResponse
    {
        $person = Person::create($request->validated());

        return $this->success($person, 'Pessoa criada com sucesso.', 201);
    }

    public function update(PersonRequest $request, Person $person): JsonResponse
    {
        $person->update($request->validated());

        return $this->success($person, 'Pessoa atualizada.');
    }

    public function destroy(Person $person): JsonResponse
    {
        if ($person->activeLoans()->exists()) {
            return $this->error(
                'Nao e possivel excluir uma pessoa com emprestimos ativos.',
                422,
                ['person' => ['Pessoa possui emprestimo ativo.']],
            );
        }

        if ($person->loans()->exists()) {
            return $this->error(
                'Nao e possivel excluir uma pessoa com historico de emprestimos.',
                422,
                ['person' => ['Pessoa possui historico de emprestimos.']],
            );
        }

        $person->delete();

        return $this->success(null, 'Pessoa removida.');
    }
}
