import { useMemo, useState } from "react";
import { PersonForm } from "../components/forms/PersonForm";
import { Modal } from "../components/ui/Modal";
import { Button } from "../components/ui/Button";
import { useAppContext } from "../context/AppContext";
import type { Person, PersonPayload } from "../types/Person";
import { screenText } from "../copy";

export default function People() {
    const { people, addPerson, updatePerson, deletePerson } = useAppContext();
    const [editingPerson, setEditingPerson] = useState<Person | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState<string | null>(null);

    const sorted = useMemo(
        () => [...people].sort((a, b) => a.name.localeCompare(b.name)),
        [people],
    );

    const handleCreate = async (payload: PersonPayload) => {
        setSubmitting(true);
        setFeedback(null);
        try {
            await addPerson(payload);
            setFeedback('Tripulante cadastrado com sucesso.');
        } catch (error) {
            console.error(error);
            setFeedback('Erro ao salvar tripulante.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleUpdate = async (payload: PersonPayload) => {
        if (!editingPerson) return;
        setSubmitting(true);
        setFeedback(null);
        try {
            await updatePerson(editingPerson.id, payload);
            setFeedback('Tripulante atualizado.');
            setEditingPerson(null);
        } catch (error) {
            console.error(error);
            setFeedback('Erro ao atualizar tripulante.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (person: Person) => {
        const confirmed = window.confirm(
            `Remover o tripulante "${person.name}"? Essa acao nao pode ser desfeita.`,
        );
        if (!confirmed) return;
        try {
            await deletePerson(person.id);
            setFeedback('Tripulante removido.');
        } catch (error) {
            console.error(error);
            setFeedback('Erro ao remover tripulante.');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {screenText.people.subtitle}
                    </p>
                    <h2 className="text-2xl font-bold">{screenText.people.title}</h2>
                </div>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                    {people.length} itens
                </span>
            </div>

            {feedback && (
                <div className="rounded-xl border border-border bg-muted/60 px-4 py-3 text-sm text-foreground">
                    {feedback}
                </div>
            )}

            <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{screenText.people.addButton}</h3>
                </div>
                <PersonForm onSubmit={handleCreate} submitting={submitting} />
            </div>

            <div className="space-y-3">
                <h3 className="text-lg font-semibold">Tripulacao</h3>
                {sorted.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border bg-muted/60 p-6 text-center text-sm text-muted-foreground">
                        {screenText.people.empty}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {sorted.map((person) => (
                            <div
                                key={person.id}
                                className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm"
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <p className="text-lg font-semibold">{person.name}</p>
                                        {person.contact && (
                                            <p className="text-sm text-muted-foreground">
                                                {person.contact}
                                            </p>
                                        )}
                                    </div>
                                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                                        {person.active_loans_count ?? 0} ativos
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    <Button
                                        size="sm"
                                        variant="secondary"
                                        onClick={() => setEditingPerson(person)}
                                    >
                                        Editar
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => handleDelete(person)}
                                    >
                                        Excluir
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Modal
                open={Boolean(editingPerson)}
                onClose={() => setEditingPerson(null)}
                title={`Editar tripulante ${editingPerson?.name ?? ''}`}
            >
                {editingPerson && (
                    <PersonForm
                        initialData={{
                            name: editingPerson.name,
                            contact: editingPerson.contact ?? '',
                        }}
                        onSubmit={handleUpdate}
                        onCancel={() => setEditingPerson(null)}
                        submitting={submitting}
                    />
                )}
            </Modal>
        </div>
    );
}
