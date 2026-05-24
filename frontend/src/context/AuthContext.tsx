import { createContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { loginRequest, registerRequest } from '../services/authService';
import { clearStoredSession, getStoredToken, getStoredUser, setStoredSession } from '../services/storage';
import type { AuthUser } from '../types';

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isBootstrapping: boolean;
  login: (input: { email: string; password: string }) => Promise<void>;
  register: (input: { name: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    const savedToken = getStoredToken();
    const savedUser = getStoredUser();

    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser) as AuthUser);
      } catch {
        clearStoredSession();
      }
    }

    setIsBootstrapping(false);
  }, []);

  const persistSession = (nextToken: string, nextUser: AuthUser) => {
    setToken(nextToken);
    setUser(nextUser);
    setStoredSession(nextToken, JSON.stringify(nextUser));
  };

  const login = async (input: { email: string; password: string }) => {
    const response = await loginRequest(input);
    persistSession(response.token, response.user);
  };

  const register = async (input: { name: string; email: string; password: string }) => {
    const response = await registerRequest(input);
    persistSession(response.token, response.user);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    clearStoredSession();
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isBootstrapping,
      login,
      register,
      logout
    }),
    [isBootstrapping, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
