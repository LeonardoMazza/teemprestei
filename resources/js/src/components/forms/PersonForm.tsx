import { useEffect, useState } from 'react';
import type { PersonPayload } from '../../types/Person';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface PersonFormProps {
    initialData?: PersonPayload;
    onSubmit: (payload: PersonPayload) => Promise<void> | void;
    onCancel?: () => void;
    submitting?: boolean;
}

export function PersonForm({
    initialData,
    onSubmit,
    onCancel,
    submitting,
}: PersonFormProps) {
    const [form, setForm] = useState<PersonPayload>({
        name: '',
        contact: '',
        ...initialData,
    });

    useEffect(() => {
        setForm((prev) => ({ ...prev, ...initialData }));
    }, [initialData]);

    const handleChange =
        (field: keyof PersonPayload) =>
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
                label="Nome"
                required
                value={form.name}
                onChange={handleChange('name')}
            />
            <Input
                label="Contato"
                value={form.contact ?? ''}
                onChange={handleChange('contact')}
            />

            <div className="flex flex-wrap gap-3">
                {onCancel && (
                    <Button type="button" variant="ghost" onClick={onCancel}>
                        Cancelar
                    </Button>
                )}
                <Button type="submit" disabled={submitting}>
                    {submitting ? 'Salvando...' : 'Salvar'}
                </Button>
            </div>
        </form>
    );
}

