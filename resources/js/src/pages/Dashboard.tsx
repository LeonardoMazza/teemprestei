import { useMemo } from "react";
import { useAppContext } from "../context/AppContext";
import { screenText } from "../copy";

export default function Dashboard() {
    const { cards, people, loans } = useAppContext();

    const activeLoans = useMemo(
        () => loans.filter((loan) => !loan.return_date),
        [loans],
    );

    return (
        <div className="space-y-6">
            <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {screenText.dashboard.subtitle}
                </p>
                <h2 className="text-2xl font-bold">{screenText.dashboard.title}</h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatCard title={screenText.dashboard.cards.openBounties} value={activeLoans.length} accent />
                <StatCard title={screenText.dashboard.cards.sailingCards} value={cards.length} />
                <StatCard title="Tripulacao" value={people.length} />
            </div>

            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Recompensas em aberto</h3>
                    <span className="text-sm text-muted-foreground">
                        {activeLoans.length} em alto-mar
                    </span>
                </div>
                {activeLoans.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border bg-muted/60 p-6 text-center text-sm text-muted-foreground">
                        {screenText.states.empty}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {activeLoans.slice(0, 6).map((loan) => (
                            <div
                                key={loan.id}
                                className="rounded-2xl border border-border bg-card p-4 shadow-sm"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <div>
                                        <p className="font-semibold">{loan.card?.name}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {loan.card?.game}
                                        </p>
                                    </div>
                                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                                        Ativo
                                    </span>
                                </div>
                                <div className="mt-3 text-sm text-muted-foreground">
                                    <div className="flex justify-between">
                                        <span className="font-medium text-foreground">
                                            Para:
                                        </span>
                                        <span>{loan.person?.name}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-medium text-foreground">
                                            Desde:
                                        </span>
                                        <span>
                                            {new Date(loan.loan_date).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-medium text-foreground">
                                            Prev. devolucao:
                                        </span>
                                        <span>
                                            {loan.expected_return_date
                                                ? new Date(
                                                      loan.expected_return_date,
                                                  ).toLocaleDateString()
                                                : "-"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

interface StatCardProps {
    title: string;
    value: number;
    accent?: boolean;
}

function StatCard({ title, value, accent }: StatCardProps) {
    return (
        <div
            className={`rounded-2xl border border-border bg-card p-4 shadow-sm ${
                accent ? "bg-gradient-to-br from-primary/10 to-primary/5" : ""
            }`}
        >
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold">{value}</p>
        </div>
    );
}
