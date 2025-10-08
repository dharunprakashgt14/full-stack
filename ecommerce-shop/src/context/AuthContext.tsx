import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { AuthContextType, User } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'auth_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as User;
        setUser(parsed);
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  const fakeLatency = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms));

  const login = useCallback(async (email: string, password: string) => {
    await fakeLatency();
    // Demo: if email includes 'admin', grant admin role
    const nextUser: User = {
      id: crypto.randomUUID(),
      name: email.split('@')[0] || 'User',
      email,
      role: email.toLowerCase().includes('admin') ? 'admin' : 'user',
    };
    setUser(nextUser);
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    await fakeLatency();
    const nextUser: User = {
      id: crypto.randomUUID(),
      name: name || email.split('@')[0] || 'User',
      email,
      role: 'user',
    };
    setUser(nextUser);
  }, []);

  const logout = () => setUser(null);

  const value: AuthContextType = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'admin',
    login,
    signup,
    logout,
  }), [user, login, signup]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};


