'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';
import type { Role, User } from './types';
import { mockUsers } from './mock-data';

interface AuthContextValue {
  user: User | null;
  role: Role;
  setRole: (role: Role) => void;
  login: (email: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>('admin');
  const user = useMemo(() => mockUsers.find((u) => u.role === role) ?? null, [role]);

  const login = (email: string) => {
    const found = mockUsers.find((u) => u.email === email && u.active);
    if (found) {
      setRole(found.role);
      return true;
    }
    return false;
  };

  const logout = () => setRole('admin');

  return (
    <AuthContext.Provider value={{ user, role, setRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
