import { BrowserRouter, NavLink, Navigate, Route, Routes } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { Button } from "../components/ui/Button";
import Cards from "../pages/Cards";
import Dashboard from "../pages/Dashboard";
import Loans from "../pages/Loans";
import People from "../pages/People";
import { navItems, routes, screenText } from "../copy";
import { useAuth } from "../context/AuthContext";
import Login from "../pages/Login";
import Register from "../pages/Register";
import { UserMenu } from "../components/ui/UserMenu";

export function AppRoutes() {
    const { token } = useAuth();
    const { error, loading, loadAll } = useAppContext();

    const isAuthed = Boolean(token);

    return (
        <BrowserRouter>
            {isAuthed ? (
                <div className="min-h-screen bg-background text-foreground">
                    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
                        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
                            <div className="flex items-center gap-3">
                                <div>
                                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                        TCG Loan Manager
                                    </p>
                                    <h1 className="text-xl font-bold">Te Emprestei</h1>
                                </div>
                                <div className="hidden gap-2 text-sm font-semibold sm:flex">
                                    {navItems.map((item) => (
                                        <NavLink
                                            key={item.to}
                                            to={item.to}
                                            className={({ isActive }) =>
                                                [
                                                    "rounded-full px-4 py-2 transition",
                                                    isActive
                                                        ? "bg-primary text-primary-foreground shadow-sm"
                                                        : "text-muted-foreground hover:bg-muted/70",
                                                ].join(" ")
                                            }
                                        >
                                            <span className="mr-1">{item.icon}</span>
                                            {item.label}
                                        </NavLink>
                                    ))}
                                </div>
                            </div>
                            <UserMenu />
                        </div>
                        <div className="flex justify-around gap-2 border-t border-border px-2 py-3 sm:hidden">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    className={({ isActive }) =>
                                        [
                                            "flex-1 rounded-xl px-3 py-2 text-center text-sm font-semibold transition",
                                            isActive
                                                ? "bg-primary text-primary-foreground shadow-sm"
                                                : "bg-muted text-foreground/80",
                                        ].join(" ")
                                    }
                                >
                                    <div className="flex flex-col items-center gap-1">
                                        <span>{item.icon}</span>
                                        <span>{item.label}</span>
                                    </div>
                                </NavLink>
                            ))}
                        </div>
                    </header>

                    <main className="mx-auto max-w-5xl px-4 pb-14 pt-6 sm:pb-12">
                        {loading && (
                            <div className="mb-4 rounded-xl bg-primary/10 px-4 py-3 text-sm text-primary">
                                {screenText.states.loading}
                            </div>
                        )}
                        {error && (
                            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                                <span>{screenText.states.error}</span>
                                <Button size="sm" variant="danger" onClick={loadAll}>
                                    Tentar novamente
                                </Button>
                            </div>
                        )}
                        <Routes>
                            <Route path={routes.dashboard} element={<Dashboard />} />
                            <Route path={routes.cards} element={<Cards />} />
                            <Route path={routes.people} element={<People />} />
                            <Route path={routes.loans} element={<Loans />} />
                            <Route path="*" element={<Navigate to={routes.dashboard} />} />
                        </Routes>
                    </main>
                </div>
            ) : (
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            )}
        </BrowserRouter>
    );
}
