'use client';

import { useAuth } from '@/lib/auth';
import type { Role } from '@/lib/types';

const roleLabels: Record<Role, string> = {
  admin: 'مسؤول',
  decorator: 'مهندس ديكور',
  storekeeper: 'أمين مخزن',
};

export function RoleSwitcher() {
  const { role, setRole } = useAuth();

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">الدور:</span>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value as Role)}
        className="rounded-md border border-border bg-background px-2 py-1 text-sm"
      >
        {(Object.keys(roleLabels) as Role[]).map((r) => (
          <option key={r} value={r}>
            {roleLabels[r]}
          </option>
        ))}
      </select>
    </div>
  );
}
