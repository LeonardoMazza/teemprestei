import { useEffect, useMemo, useState } from "react";
import type { Card } from "../../types/Card";
import type { LoanPayload } from "../../types/Loan";
import type { Person } from "../../types/Person";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

interface LoanFormProps {
    cards: Card[];
    people: Person[];
    submitting?: boolean;
    onSubmit: (payload: LoanPayload) => Promise<void> | void;
}

const today = () => new Date().toISOString().slice(0, 10);

export function LoanForm({ cards, people, submitting, onSubmit }: LoanFormProps) {
    const [form, setForm] = useState<LoanPayload>({
        card_id: cards[0]?.id ?? 0,
        person_id: people[0]?.id ?? 0,
        loan_date: today(),
        expected_return_date: "",
        reason: "",
    });

    useEffect(() => {
        setForm((prev) => ({
            ...prev,
            card_id: prev.card_id || cards[0]?.id || 0,
            person_id: prev.person_id || people[0]?.id || 0,
        }));
    }, [cards, people]);

    const handleChange =
        (field: keyof LoanPayload) =>
        (
            event: React.ChangeEvent<
                HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
            >,
        ) => {
            const value =
                field === "card_id" || field === "person_id"
                    ? Number(event.target.value)
                    : event.target.value;
            setForm((prev) => ({ ...prev, [field]: value }));
        };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        await onSubmit({
            ...form,
            expected_return_date: form.expected_return_date || null,
            reason: form.reason?.trim() || null,
        });
    };

    const disabled = useMemo(() => !cards.length || !people.length, [cards, people]);

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-sm">
                    <span className="font-medium text-foreground">Carta</span>
                    <select
                        className="w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
                        value={form.card_id}
                        onChange={handleChange("card_id")}
                        required
                        disabled={disabled}
                    >
                        {cards.map((card) => (
                            <option key={card.id} value={card.id}>
                                {card.name} - {card.game}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="flex flex-col gap-1 text-sm">
                    <span className="font-medium text-foreground">Pessoa</span>
                    <select
                        className="w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
                        value={form.person_id}
                        onChange={handleChange("person_id")}
                        required
                        disabled={disabled}
                    >
                        {people.map((person) => (
                            <option key={person.id} value={person.id}>
                                {person.name}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                    label="Data do emprestimo"
                    type="date"
                    required
                    value={form.loan_date}
                    onChange={handleChange("loan_date")}
                />
                <Input
                    label="Previsao de devolucao"
                    type="date"
                    value={form.expected_return_date ?? ""}
                    onChange={handleChange("expected_return_date")}
                />
            </div>

            <Input
                label="Motivo (opcional)"
                multiline
                value={form.reason ?? ""}
                onChange={handleChange("reason")}
                helper="Ex.: campeonato, teste, troca"
            />

            <Button type="submit" disabled={submitting || disabled} fullWidth>
                {submitting ? "Criando..." : "Registrar emprestimo"}
            </Button>
        </form>
    );
}
