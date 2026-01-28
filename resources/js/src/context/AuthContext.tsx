import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react';
import { hydrateUser, login, logout, persistUser, register } from '../services/authService';
import type { LoginPayload, RegisterPayload, User } from '../types/User';
import { setAuthToken } from '../api/axios';

interface AuthContextValue {
    user: User | null;
    token: string | null;
    loading: boolean;
    error: string | null;
    login: (payload: LoginPayload) => Promise<void>;
    register: (payload: RegisterPayload) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(hydrateUser());
    const [token, setToken] = useState<string | null>(
        typeof localStorage !== 'undefined' ? localStorage.getItem('auth_token') : null,
    );
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setAuthToken(token);
        persistUser(user);
    }, [token, user]);

    const handleLogin = useCallback(async (payload: LoginPayload): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            const data = await login(payload);
            setToken(data.token);
            setUser(data.user);
        } catch (err) {
            console.error(err);
            setError('Nao foi possivel autenticar.');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const handleRegister = useCallback(async (payload: RegisterPayload): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            const data = await register(payload);
            setToken(data.token);
            setUser(data.user);
        } catch (err) {
            console.error(err);
            setError('Nao foi possivel registrar.');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const handleLogout = useCallback(async (): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await logout();
        } catch (err) {
            console.error(err);
        } finally {
            setToken(null);
            setUser(null);
            setLoading(false);
        }
    }, []);

    const value = useMemo(
        () => ({
            user,
            token,
            loading,
            error,
            login: handleLogin,
            register: handleRegister,
            logout: handleLogout,
        }),
        [user, token, loading, error, handleLogin, handleRegister, handleLogout],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = (): AuthContextValue => {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error('useAuth deve ser usado dentro de AuthProvider');
    }
    return ctx;
};
