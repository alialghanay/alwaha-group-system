'use client';

import { useAuth } from '@/lib/auth';
import { RoleSwitcher } from './role-switcher';
import { LogOut } from 'lucide-react';

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="no-print flex items-center justify-between border-b border-border bg-card px-4 py-3 shadow-sm">
      <div className="flex items-center gap-4">
        <RoleSwitcher />
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-semibold">{user?.name}</p>
          <p className="text-xs text-muted-foreground">{user?.email}</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-1 rounded-md p-2 text-sm text-destructive transition-colors hover:bg-destructive/10"
          title="خروج"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">خروج</span>
        </button>
      </div>
    </header>
  );
}
