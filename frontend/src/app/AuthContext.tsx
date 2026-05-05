import { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../api/client';
import type { Role, User } from '../api/types';

interface AuthContextValue {
  user: User | null;
  token: string | null;
  login(email: string, password: string): Promise<void>;
  register(input: { name: string; email: string; password: string; role: Role; grade?: number }): Promise<void>;
  logout(): void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState(() => localStorage.getItem('mathcoach-token'));
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem('mathcoach-user');
    return raw ? JSON.parse(raw) : null;
  });

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      async login(email, password) {
        const { data } = await api.post('/auth/login', { email, password });
        localStorage.setItem('mathcoach-token', data.token);
        localStorage.setItem('mathcoach-user', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
      },
      async register(input) {
        const { data } = await api.post('/auth/register', input);
        localStorage.setItem('mathcoach-token', data.token);
        localStorage.setItem('mathcoach-user', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
      },
      logout() {
        localStorage.removeItem('mathcoach-token');
        localStorage.removeItem('mathcoach-user');
        setToken(null);
        setUser(null);
      }
    }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
