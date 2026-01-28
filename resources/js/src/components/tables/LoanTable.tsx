import { Button } from "../ui/Button";
import type { Loan } from "../../types/Loan";
import { screenText } from "../../copy";

interface LoanTableProps {
    loans: Loan[];
    onReturn: (id: number) => Promise<void> | void;
}

const formatDate = (date?: string | null) =>
    date ? new Date(date).toLocaleDateString() : "-";

const getStatus = (loan: Loan) => {
    const status = loan.status;

    if (status === 'RETURNED') {
        return { label: screenText.loans.returned, color: 'bg-muted text-muted-foreground' };
    }

    if (status === 'OVERDUE') {
        return { label: 'Atrasado', color: 'bg-rose-500/15 text-rose-500' };
    }

    if (status === 'ACTIVE') {
        return { label: 'Em aberto', color: 'bg-primary/10 text-primary' };
    }

    if (loan.return_date) {
        return { label: screenText.loans.returned, color: 'bg-muted text-muted-foreground' };
    }

    if (loan.expected_return_date) {
        const today = new Date().toISOString().slice(0, 10);
        if (loan.expected_return_date < today) {
            return { label: 'Atrasado', color: 'bg-rose-500/15 text-rose-500' };
        }
    }

    return { label: 'Em aberto', color: 'bg-primary/10 text-primary' };
};

export function LoanTable({ loans, onReturn }: LoanTableProps) {
    if (!loans.length) {
        return (
            <div className="rounded-2xl border border-dashed border-border bg-muted/60 p-6 text-center text-sm text-muted-foreground">
                {screenText.states.empty}
            </div>
        );
    }

    return (
        <>
            <div className="space-y-3 md:hidden">
                {loans.map((loan) => {
                    const status = getStatus(loan);
                    return (
                        <div
                            key={loan.id}
                            className="rounded-2xl border border-border bg-card p-4 shadow-sm"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <div>
                                    <p className="text-sm font-semibold">{loan.card?.name}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {loan.person?.name}
                                    </p>
                                </div>
                                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status.color}`}>
                                    {status.label}
                                </span>
                            </div>
                            <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                                <div>
                                    <span className="font-medium text-foreground">Emprestado:</span>{" "}
                                    {formatDate(loan.loan_date)}
                                </div>
                                <div>
                                    <span className="font-medium text-foreground">Prev. devolucao:</span>{" "}
                                    {formatDate(loan.expected_return_date)}
                                </div>
                                <div>
                                    <span className="font-medium text-foreground">Devolucao:</span>{" "}
                                    {formatDate(loan.return_date)}
                                </div>
                                {loan.reason && (
                                    <div>
                                        <span className="font-medium text-foreground">Motivo:</span>{" "}
                                        {loan.reason}
                                    </div>
                                )}
                            </div>
                            {!loan.return_date && (
                                <Button
                                    className="mt-4 w-full"
                                    variant="secondary"
                                    onClick={() => onReturn(loan.id)}
                                >
                                    {screenText.loans.markReturned}
                                </Button>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="hidden overflow-hidden rounded-2xl border border-border shadow-sm md:block">
                <table className="min-w-full divide-y divide-border bg-card text-sm">
                    <thead className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
                        <tr>
                            <th className="px-4 py-3">Carta</th>
                            <th className="px-4 py-3">Pessoa</th>
                            <th className="px-4 py-3">Emprestimo</th>
                            <th className="px-4 py-3">Previsao</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Devolucao</th>
                            <th className="px-4 py-3 text-right">Acoes</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {loans.map((loan) => {
                            const status = getStatus(loan);
                            return (
                                <tr key={loan.id} className="hover:bg-muted/60">
                                    <td className="px-4 py-3 font-semibold">
                                        {loan.card?.name}
                                        <p className="text-xs text-muted-foreground">
                                            {loan.card?.game}
                                        </p>
                                    </td>
                                    <td className="px-4 py-3">{loan.person?.name}</td>
                                    <td className="px-4 py-3">{formatDate(loan.loan_date)}</td>
                                    <td className="px-4 py-3">
                                        {formatDate(loan.expected_return_date)}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${status.color}`}
                                        >
                                            {status.label}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">{formatDate(loan.return_date)}</td>
                                    <td className="px-4 py-3 text-right">
                                        {loan.return_date ? (
                                            <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                                                {screenText.loans.returned}
                                            </span>
                                        ) : (
                                            <Button
                                                size="sm"
                                                variant="secondary"
                                                onClick={() => onReturn(loan.id)}
                                            >
                                                {screenText.loans.markReturned}
                                            </Button>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </>
    );
}
