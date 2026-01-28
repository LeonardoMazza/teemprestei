import axios from 'axios';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

const token = localStorage.getItem(TOKEN_KEY);
if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
}

export function setAuthToken(tokenValue: string | null): void {
    if (tokenValue) {
        localStorage.setItem(TOKEN_KEY, tokenValue);
        api.defaults.headers.common.Authorization = `Bearer ${tokenValue}`;
        return;
    }

    localStorage.removeItem(TOKEN_KEY);
    delete api.defaults.headers.common.Authorization;
}

function clearUserStorage(): void {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
}

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error?.response?.status;
        if (status === 401) {
            clearUserStorage();
            delete api.defaults.headers.common.Authorization;
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    },
);

export default api;
