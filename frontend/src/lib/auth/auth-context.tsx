import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { apiClient } from '../api/client';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  /** Returns the logged-in user so caller can decide where to navigate */
  login: (email: string, password: string) => Promise<User>;
  signup: (email: string, password: string, name: string) => Promise<User>;
  logout: () => void;
  clearError: () => void;
}

const AUTH_STORAGE_KEY = 'auth_session';

// SSR-safe localStorage helpers
const isBrowser = typeof window !== 'undefined' && typeof localStorage !== 'undefined';

function saveSession(user: User, token: string) {
  if (!isBrowser) return;
  const session = { user, token, savedAt: Date.now() };
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  apiClient.setToken(token);
}

function clearSession() {
  if (!isBrowser) return;
  localStorage.removeItem(AUTH_STORAGE_KEY);
  apiClient.setToken(null);
}

function loadSession(): { user: User; token: string } | null {
  if (!isBrowser) return null;
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const { user, token, savedAt } = JSON.parse(raw);
    if (!user || !token) return null;
    if (Date.now() - savedAt > 23 * 60 * 60 * 1000) {
      clearSession();
      return null;
    }
    return { user, token };
  } catch {
    clearSession();
    return null;
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Bootstrap from storage on mount
  useEffect(() => {
    const session = loadSession();
    if (session) {
      setUser(session.user);
      setToken(session.token);
      apiClient.setToken(session.token);
    }
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<User> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        let msg = 'Login failed';
        try {
          const err = await response.json();
          msg = err.message || err.error || msg;
        } catch {
          if (response.status === 401) msg = 'Invalid email or password';
          else if (response.status === 404) msg = 'Authentication service unavailable';
          else if (response.status >= 500) msg = 'Server error. Please try again later.';
        }
        throw new Error(msg);
      }

      const data = await response.json();
      const accessToken: string = data.token || data.access_token;
      const newUser: User = {
        id: data.id,
        email: data.email,
        name: data.username || data.firstName || data.email,
        role: (data.role?.toLowerCase() === 'admin' ? 'admin' : 'user') as 'user' | 'admin',
        avatar: data.avatar,
        createdAt: data.createdAt || new Date().toISOString(),
      };

      setUser(newUser);
      setToken(accessToken);
      saveSession(newUser, accessToken);
      return newUser; // ← caller uses role to decide where to navigate
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed. Please try again.';
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signup = useCallback(async (email: string, password: string, name: string): Promise<User> => {
    setIsLoading(true);
    setError(null);
    try {
      const [firstName, ...rest] = name.trim().split(' ');
      const lastName = rest.join(' ');

      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          username: firstName.toLowerCase() + Date.now().toString().slice(-4),
          firstName,
          lastName: lastName || undefined,
        }),
      });

      if (!response.ok) {
        let msg = 'Signup failed';
        try {
          const err = await response.json();
          msg = err.message || err.error || msg;
        } catch {
          if (response.status === 409 || response.status === 400) msg = 'Email or username already exists';
          else if (response.status >= 500) msg = 'Server error. Please try again later.';
        }
        throw new Error(msg);
      }

      const data = await response.json();
      const accessToken: string = data.token || data.access_token;
      const newUser: User = {
        id: data.id,
        email: data.email,
        name: data.username || data.firstName || data.email,
        role: 'user',
        avatar: data.avatar,
        createdAt: data.createdAt || new Date().toISOString(),
      };

      setUser(newUser);
      setToken(accessToken);
      saveSession(newUser, accessToken);
      return newUser; // ← caller uses this to navigate
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Signup failed. Please try again.';
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setError(null);
    clearSession();
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        isLoading,
        error,
        login,
        signup,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
