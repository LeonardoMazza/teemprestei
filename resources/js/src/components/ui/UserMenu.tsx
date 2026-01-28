import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "./Button";

export function UserMenu() {
    const { user, logout, loading } = useAuth();
    const [open, setOpen] = useState(false);

    if (!user) return null;

    return (
        <div className="relative">
            <button
                onClick={() => setOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm font-semibold text-foreground shadow-sm transition hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                    {user.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden sm:block max-w-[160px] truncate text-left">{user.name}</span>
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-border bg-card p-2 shadow-lg">
                    <div className="px-3 py-2 text-sm text-muted-foreground">
                        {user.email}
                    </div>
                    <Button
                        variant="ghost"
                        className="w-full justify-start text-sm"
                        onClick={async () => {
                            await logout();
                            setOpen(false);
                        }}
                        disabled={loading}
                    >
                        {loading ? "Saindo..." : "Sair"}
                    </Button>
                </div>
            )}
        </div>
    );
}
