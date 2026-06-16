'use client';

import { useAuth } from '@/lib/auth';
import { Card, CardContent } from '@/components/ui/card';
import { useDataStore } from '@/lib/data-store';
import { Calendar, Package, ClipboardList, AlertCircle } from 'lucide-react';

const roleTitles: Record<string, string> = {
  admin: 'لوحة المسؤول',
  decorator: 'لوحة مهندس الديكور',
  storekeeper: 'لوحة أمين المخزن',
};

const statStyles = [
  { icon: Calendar, color: 'bg-blue-100 text-blue-700' },
  { icon: Package, color: 'bg-emerald-100 text-emerald-700' },
  { icon: ClipboardList, color: 'bg-amber-100 text-amber-700' },
  { icon: AlertCircle, color: 'bg-rose-100 text-rose-700' },
];

export default function DashboardPage() {
  const { role, user } = useAuth();
  const { events, items, requests } = useDataStore();

  const stats = [
    { label: 'الأحداث النشطة', value: events.filter((e) => !e.archived).length },
    { label: 'الأصناف', value: items.length },
    { label: 'طلبات الإعارة', value: requests.length },
    { label: 'طلبات قيد المراجعة', value: requests.filter((r) => r.status === 'pending').length },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-gradient-to-l from-primary/20 to-primary/5 p-6 shadow-sm">
        <h2 className="text-2xl font-bold">{roleTitles[role]}</h2>
        <p className="mt-1 text-muted-foreground">مرحبًا {user?.name}، هذه نظرة عامة سريعة على النظام.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const { icon: Icon, color } = statStyles[index];
          return (
            <Card key={stat.label} className="overflow-hidden">
              <CardContent className="flex items-center gap-4 p-5">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${color}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
