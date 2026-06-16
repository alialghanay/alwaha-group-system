'use client';

import { useAuth } from '@/lib/auth';
import { RoleSwitcher } from './role-switcher';

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="no-print flex items-center justify-between border-b border-border bg-card px-4 py-3">
      <div className="flex items-center gap-4">
        <RoleSwitcher />
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">{user?.name}</span>
        <span className="rounded bg-muted px-2 py-0.5 text-xs">{user?.role}</span>
        <button onClick={logout} className="text-sm text-destructive hover:underline">
          خروج
        </button>
      </div>
    </header>
  );
}
