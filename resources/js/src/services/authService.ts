import api, { setAuthToken } from '../api/axios';
import type {
    AuthResponse,
    LoginPayload,
    RegisterPayload,
    User,
} from '../types/User';
import type { ApiResponse } from '../types/Api';

export async function login(payload: LoginPayload): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/login', payload);
    const data = response.data.data;
    setAuthToken(data.token);
    return data;
}

export async function register(payload: RegisterPayload): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/register', payload);
    const data = response.data.data;
    setAuthToken(data.token);
    return data;
}

export async function logout(): Promise<void> {
    try {
        await api.post('/logout');
    } finally {
        setAuthToken(null);
    }
}

export function hydrateUser(): User | null {
    const raw = localStorage.getItem('auth_user');
    if (!raw) return null;
    try {
        return JSON.parse(raw) as User;
    } catch {
        localStorage.removeItem('auth_user');
        return null;
    }
}

export function persistUser(user: User | null): void {
    if (user) {
        localStorage.setItem('auth_user', JSON.stringify(user));
    } else {
        localStorage.removeItem('auth_user');
    }
}

