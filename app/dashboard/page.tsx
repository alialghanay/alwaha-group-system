'use client';

import { useAuth } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDataStore } from '@/lib/data-store';
import { Calendar, Package, ClipboardList, AlertCircle } from 'lucide-react';

const roleTitles: Record<string, string> = {
  admin: 'لوحة المسؤول',
  decorator: 'لوحة مهندس الديكور',
  storekeeper: 'لوحة أمين المخزن',
};

export default function DashboardPage() {
  const { role, user } = useAuth();
  const { events, items, requests } = useDataStore();

  const stats = [
    { label: 'الأحداث النشطة', value: events.filter((e) => !e.archived).length, icon: Calendar },
    { label: 'الأصناف', value: items.length, icon: Package },
    { label: 'طلبات الإعارة', value: requests.length, icon: ClipboardList },
    { label: 'طلبات قيد المراجعة', value: requests.filter((r) => r.status === 'pending').length, icon: AlertCircle },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">{roleTitles[role]}</h2>
        <p className="text-muted-foreground">مرحبًا {user?.name}، هذه نظرة عامة سريعة على النظام.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <stat.icon size={16} />
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
