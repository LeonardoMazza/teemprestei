import { useEffect, useState } from "react";
import type { CardPayload } from "../../types/Card";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

interface CardFormProps {
    initialData?: CardPayload;
    onSubmit: (payload: CardPayload) => Promise<void> | void;
    onCancel?: () => void;
    submitting?: boolean;
}

export function CardForm({
    initialData,
    onSubmit,
    onCancel,
    submitting,
}: CardFormProps) {
    const [form, setForm] = useState<CardPayload>({
        name: "",
        game: "",
        edition: "",
        notes: "",
        ...initialData,
    });

    useEffect(() => {
        setForm((prev) => ({ ...prev, ...initialData }));
    }, [initialData]);

    const handleChange =
        (field: keyof CardPayload) =>
        (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            setForm((prev) => ({ ...prev, [field]: event.target.value }));
        };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        await onSubmit(form);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input
                label="Nome da carta"
                required
                value={form.name}
                onChange={handleChange("name")}
            />
            <Input
                label="Jogo"
                required
                value={form.game}
                onChange={handleChange("game")}
            />
            <Input
                label="Edicao"
                value={form.edition ?? ""}
                onChange={handleChange("edition")}
            />
            <Input
                label="Notas"
                multiline
                value={form.notes ?? ""}
                onChange={handleChange("notes")}
            />

            <div className="flex flex-wrap gap-3">
                {onCancel && (
                    <Button type="button" variant="ghost" onClick={onCancel}>
                        Cancelar
                    </Button>
                )}
                <Button type="submit" disabled={submitting}>
                    {submitting ? "Salvando..." : "Salvar"}
                </Button>
            </div>
        </form>
    );
}
