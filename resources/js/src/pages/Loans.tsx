import { useMemo, useState } from "react";
import { LoanForm } from "../components/forms/LoanForm";
import { LoanTable } from "../components/tables/LoanTable";
import { Button } from "../components/ui/Button";
import { useAppContext } from "../context/AppContext";
import type { Loan } from "../types/Loan";
import { screenText } from "../copy";

type LoanStatus = 'all' | 'active' | 'overdue' | 'returned';

const statusLabel: Record<LoanStatus, string> = {
    all: 'Todos',
    active: 'Ativos',
    overdue: 'Atrasados',
    returned: 'Devolvidos',
};

const resolveStatus = (loan: Loan): LoanStatus => {
    if (loan.status === 'RETURNED' || loan.return_date) return 'returned';
    if (loan.status === 'OVERDUE') return 'overdue';
    if (loan.status === 'ACTIVE') return 'active';

    if (loan.return_date) return 'returned';

    if (loan.expected_return_date) {
        const today = new Date().toISOString().slice(0, 10);
        if (loan.expected_return_date < today) {
            return 'overdue';
        }
    }

    return 'active';
};

export default function Loans() {
    const { loans, cards, people, createLoan, returnLoan } = useAppContext();
    const [statusFilter, setStatusFilter] = useState<LoanStatus>('all');
    const [personFilter, setPersonFilter] = useState<number | 'all'>('all');
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState<string | null>(null);

    const filteredLoans = useMemo(() => {
        return loans.filter((loan) => {
            const statusMatches =
                statusFilter === 'all' || resolveStatus(loan) === statusFilter;
            const personMatches =
                personFilter === 'all' || loan.person_id === Number(personFilter);
            return statusMatches && personMatches;
        });
    }, [loans, statusFilter, personFilter]);

    const handleCreate = async (payload: Parameters<typeof createLoan>[0]) => {
        setSubmitting(true);
        setFeedback(null);
        try {
            await createLoan(payload);
            setFeedback('Acordo firmado.');
        } catch (error) {
            console.error(error);
            setFeedback('Erro ao registrar acordo.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleReturn = async (id: number) => {
        const confirmed = window.confirm(screenText.loans.confirmReturn);
        if (!confirmed) return;
        try {
            await returnLoan(id);
            setFeedback('Recompensa paga, carta devolvida.');
        } catch (error) {
            console.error(error);
            setFeedback('Erro ao marcar devolucao.');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {screenText.loans.subtitle}
                </p>
                <h2 className="text-2xl font-bold">{screenText.loans.title}</h2>
                <p className="text-sm text-muted-foreground">
                    Cartas emprestadas pelo mundo.
                </p>
            </div>

            {feedback && (
                <div className="rounded-xl border border-border bg-muted/60 px-4 py-3 text-sm text-foreground">
                    {feedback}
                </div>
            )}

            <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{screenText.loans.newLoanTitle}</h3>
                </div>
                <LoanForm
                    cards={cards}
                    people={people}
                    submitting={submitting}
                    onSubmit={handleCreate}
                />
            </div>

            <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex flex-wrap gap-2">
                        {(['all', 'active', 'overdue', 'returned'] as LoanStatus[]).map(
                            (status) => (
                                <Button
                                    key={status}
                                    size="sm"
                                    variant={statusFilter === status ? 'primary' : 'ghost'}
                                    onClick={() => setStatusFilter(status)}
                                >
                                    {statusLabel[status]}
                                </Button>
                            ),
                        )}
                    </div>

                    <label className="ml-auto flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground">Pessoa</span>
                        <select
                            className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                            value={personFilter}
                            onChange={(e) =>
                                setPersonFilter(
                                    e.target.value === 'all' ? 'all' : Number(e.target.value),
                                )
                            }
                        >
                            <option value="all">Todos</option>
                            {people.map((person) => (
                                <option key={person.id} value={person.id}>
                                    {person.name}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                <LoanTable loans={filteredLoans} onReturn={handleReturn} />
            </div>
        </div>
    );
}
