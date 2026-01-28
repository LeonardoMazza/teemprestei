import { useMemo, useState } from "react";
import { CardForm } from "../components/forms/CardForm";
import { Modal } from "../components/ui/Modal";
import { Button } from "../components/ui/Button";
import { useAppContext } from "../context/AppContext";
import type { Card, CardPayload } from "../types/Card";
import { screenText } from "../copy";

export default function Cards() {
    const { cards, addCard, updateCard, deleteCard } = useAppContext();
    const [editingCard, setEditingCard] = useState<Card | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState<string | null>(null);

    const sorted = useMemo(
        () => [...cards].sort((a, b) => a.name.localeCompare(b.name)),
        [cards],
    );

    const handleCreate = async (payload: CardPayload) => {
        setSubmitting(true);
        setFeedback(null);
        try {
            await addCard(payload);
            setFeedback('Carta adicionada ao cofre.');
        } catch (error) {
            console.error(error);
            setFeedback('Erro ao salvar a carta.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleUpdate = async (payload: CardPayload) => {
        if (!editingCard) return;
        setSubmitting(true);
        setFeedback(null);
        try {
            await updateCard(editingCard.id, payload);
            setFeedback('Carta atualizada.');
            setEditingCard(null);
        } catch (error) {
            console.error(error);
            setFeedback('Erro ao atualizar a carta.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (card: Card) => {
        const confirmed = window.confirm(
            `Remover a carta "${card.name}" do cofre? Essa acao nao pode ser desfeita.`,
        );
        if (!confirmed) return;
        try {
            await deleteCard(card.id);
            setFeedback('Carta removida.');
        } catch (error) {
            console.error(error);
            setFeedback('Erro ao remover a carta.');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {screenText.cards.title}
                    </p>
                    <h2 className="text-2xl font-bold">{screenText.cards.title}</h2>
                </div>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                    {cards.length} itens
                </span>
            </div>

            {feedback && (
                <div className="rounded-xl border border-border bg-muted/60 px-4 py-3 text-sm text-foreground">
                    {feedback}
                </div>
            )}

            <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{screenText.cards.addButton}</h3>
                </div>
                <CardForm onSubmit={handleCreate} submitting={submitting} />
            </div>

            <div className="space-y-3">
                <h3 className="text-lg font-semibold">Cartas cadastradas</h3>
                {sorted.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border bg-muted/60 p-6 text-center text-sm text-muted-foreground">
                        {screenText.cards.empty}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {sorted.map((card) => (
                            <div
                                key={card.id}
                                className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm"
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <p className="text-lg font-semibold">{card.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {card.game}
                                        </p>
                                        {card.edition && (
                                            <p className="text-xs text-muted-foreground">
                                                Edicao: {card.edition}
                                            </p>
                                        )}
                                    </div>
                                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                                        {card.active_loans_count ?? 0} ativos
                                    </span>
                                </div>
                                {card.notes && (
                                    <p className="text-sm text-muted-foreground">{card.notes}</p>
                                )}
                                <div className="flex flex-wrap gap-2">
                                    <Button
                                        size="sm"
                                        variant="secondary"
                                        onClick={() => setEditingCard(card)}
                                    >
                                        Editar
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => handleDelete(card)}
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
                open={Boolean(editingCard)}
                onClose={() => setEditingCard(null)}
                title={`Editar carta ${editingCard?.name ?? ''}`}
            >
                {editingCard && (
                    <CardForm
                        initialData={{
                            name: editingCard.name,
                            game: editingCard.game,
                            edition: editingCard.edition ?? '',
                            notes: editingCard.notes ?? '',
                        }}
                        onSubmit={handleUpdate}
                        onCancel={() => setEditingCard(null)}
                        submitting={submitting}
                    />
                )}
            </Modal>
        </div>
    );
}
