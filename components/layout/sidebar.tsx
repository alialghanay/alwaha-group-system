'use client';

import type { ElementType } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { getNavForRole } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Users, Shield, Calendar, BarChart3, Package, ClipboardList, RotateCcw, ClipboardCheck, FileText } from 'lucide-react';

const iconMap: Record<string, ElementType> = {
  LayoutDashboard,
  Users,
  Shield,
  Calendar,
  BarChart3,
  Package,
  ClipboardList,
  RotateCcw,
  ClipboardCheck,
  FileText,
};

export function Sidebar() {
  const { role } = useAuth();
  const pathname = usePathname();
  const items = getNavForRole(role);

  return (
    <aside className="no-print hidden w-64 flex-col border-l border-border bg-card md:flex">
      <div className="border-b border-border p-4">
        <h1 className="text-lg font-bold text-primary">مجموعة الواحة</h1>
        <p className="text-xs text-muted-foreground">نظام إدارة المخازن</p>
      </div>
      <nav className="flex-1 overflow-y-auto p-2">
        <ul className="space-y-1">
          {items.map((item) => {
            const Icon = iconMap[item.icon];
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    active ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                  )}
                >
                  {Icon && <Icon size={18} />}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
