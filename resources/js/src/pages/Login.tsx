import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const navigate = useNavigate();
    const { login, loading, error } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setMessage(null);
        try {
            await login({ email, password });
            navigate("/");
        } catch (err) {
            console.error(err);
            setMessage("Nao foi possivel entrar. Verifique os dados.");
        }
    };

    return (
        <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-8 text-foreground">
            <div className="mb-6 text-center">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Bem-vindo ao conves</p>
                <h1 className="text-2xl font-bold">Entrar na tripulacao</h1>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <Input
                    label="Email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                    label="Senha"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                {(message || error) && (
                    <div className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                        {message || error}
                    </div>
                )}
                <Button type="submit" fullWidth disabled={loading}>
                    {loading ? "Entrando..." : "Entrar"}
                </Button>
            </form>
            <p className="mt-4 text-center text-sm text-muted-foreground">
                Ainda nao tem conta?{" "}
                <Link className="font-semibold text-primary hover:underline" to="/register">
                    Registrar
                </Link>
            </p>
        </div>
    );
}
