import type { Role } from './types';

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  roles: Role[];
}

export const navItems: NavItem[] = [
  { label: 'الرئيسية', href: '/dashboard', icon: 'LayoutDashboard', roles: ['admin', 'decorator', 'storekeeper'] },
  { label: 'المستخدمين', href: '/admin/users', icon: 'Users', roles: ['admin'] },
  { label: 'الأدوار والصلاحيات', href: '/admin/roles', icon: 'Shield', roles: ['admin'] },
  { label: 'الأحداث', href: '/admin/events', icon: 'Calendar', roles: ['admin'] },
  { label: 'التقارير', href: '/admin/reports', icon: 'BarChart3', roles: ['admin'] },
  { label: 'أحداثي', href: '/decorator/events', icon: 'Calendar', roles: ['decorator'] },
  { label: 'طلبات الإعارة', href: '/decorator/requests', icon: 'ClipboardList', roles: ['decorator'] },
  { label: 'متابعة الطلبات', href: '/decorator/tracking', icon: 'Package', roles: ['decorator'] },
  { label: 'التصنيفات', href: '/storekeeper/categories', icon: 'Package', roles: ['storekeeper'] },
  { label: 'الأصناف', href: '/storekeeper/items', icon: 'Package', roles: ['storekeeper'] },
  { label: 'الطلبات الواردة', href: '/storekeeper/requests', icon: 'ClipboardList', roles: ['storekeeper'] },
  { label: 'المرتجعات والتالف', href: '/storekeeper/returns', icon: 'RotateCcw', roles: ['storekeeper'] },
  { label: 'الجرد', href: '/storekeeper/stocktaking', icon: 'ClipboardCheck', roles: ['storekeeper'] },
  { label: 'التقارير', href: '/storekeeper/reports', icon: 'FileText', roles: ['storekeeper'] },
];

export function getNavForRole(role: Role): NavItem[] {
  return navItems.filter((item) => item.roles.includes(role));
}
