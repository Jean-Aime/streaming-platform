import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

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
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [token, setTokenState] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('auth');
    if (stored) {
      try {
        const { user: storedUser, token: storedToken } = JSON.parse(stored);
        setUserState(storedUser);
        setTokenState(storedToken);
      } catch (e) {
        console.error('Failed to load auth from storage');
        localStorage.removeItem('auth');
      }
    }
  }, []);

  useEffect(() => {
    if (user && token) {
      localStorage.setItem('auth', JSON.stringify({ user, token }));
    } else {
      localStorage.removeItem('auth');
    }
  }, [user, token]);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        let errorMessage = 'Login failed';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch {
          if (response.status === 401) {
            errorMessage = 'Invalid email or password';
          } else if (response.status >= 500) {
            errorMessage = 'Server error. Please try again later.';
          } else if (response.status === 404) {
            errorMessage = 'Authentication service not available';
          }
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      const user = {
        id: data.id,
        email: data.email,
        name: data.username || data.firstName || data.email,
        role: data.role || 'user',
        avatar: data.avatar,
        createdAt: data.createdAt || new Date().toISOString(),
      };
      setUserState(user);
      setTokenState(data.token || data.access_token);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed. Please try again.';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const [firstName, ...lastNameParts] = name.split(' ');
      const lastName = lastNameParts.join(' ');
      
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email, 
          password, 
          username: firstName.toLowerCase(),
          firstName: firstName,
          lastName: lastName || '',
        }),
      });

      if (!response.ok) {
        let errorMessage = 'Signup failed';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch {
          if (response.status === 409) {
            errorMessage = 'Email already exists';
          } else if (response.status >= 500) {
            errorMessage = 'Server error. Please try again later.';
          } else if (response.status === 404) {
            errorMessage = 'Registration service not available';
          } else if (response.status === 400) {
            errorMessage = 'Invalid input. Please check your details.';
          }
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      const user = {
        id: data.id,
        email: data.email,
        name: data.username || data.firstName || data.email,
        role: data.role || 'user',
        avatar: data.avatar,
        createdAt: data.createdAt || new Date().toISOString(),
      };
      setUserState(user);
      setTokenState(data.token || data.access_token);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Signup failed. Please try again.';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUserState(null);
    setTokenState(null);
    setError(null);
  };

  const setUser = (newUser: User | null) => {
    setUserState(newUser);
  };

  const setToken = (newToken: string | null) => {
    setTokenState(newToken);
  };

  const clearError = () => {
    setError(null);
  };

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated: !!user,
    isLoading,
    error,
    login,
    signup,
    logout,
    setUser,
    setToken,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
