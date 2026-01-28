import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";

export default function Register() {
    const navigate = useNavigate();
    const { register, loading, error } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirmation, setPasswordConfirmation] = useState("");
    const [message, setMessage] = useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setMessage(null);
        try {
            await register({
                name,
                email,
                password,
                password_confirmation: passwordConfirmation,
            });
            navigate("/");
        } catch (err) {
            console.error(err);
            setMessage("Nao foi possivel registrar. Confira os dados.");
        }
    };

    return (
        <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-8 text-foreground">
            <div className="mb-6 text-center">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Junte-se a tripulacao</p>
                <h1 className="text-2xl font-bold">Registrar</h1>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <Input
                    label="Nome"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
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
                <Input
                    label="Confirmar senha"
                    type="password"
                    required
                    value={passwordConfirmation}
                    onChange={(e) => setPasswordConfirmation(e.target.value)}
                />
                {(message || error) && (
                    <div className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                        {message || error}
                    </div>
                )}
                <Button type="submit" fullWidth disabled={loading}>
                    {loading ? "Registrando..." : "Registrar"}
                </Button>
            </form>
            <p className="mt-4 text-center text-sm text-muted-foreground">
                Ja tem conta?{" "}
                <Link className="font-semibold text-primary hover:underline" to="/login">
                    Entrar
                </Link>
            </p>
        </div>
    );
}
