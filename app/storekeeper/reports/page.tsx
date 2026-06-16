'use client';

import { useDataStore } from '@/lib/data-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SimpleBarChart } from '@/components/charts/simple-bar-chart';
import { exportToCSV } from '@/lib/export-utils';

export default function StorekeeperReportsPage() {
  const { items, requests, stocktaking } = useDataStore();

  const stockRows = items.map((item) => ({
    name: item.name,
    total: item.totalQuantity,
    available: item.availableQuantity,
  }));

  const requestStatusData = ['pending', 'preparing', 'exited', 'returned'].map((status) => ({
    name: status,
    value: requests.filter((r) => r.status === status).length,
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">التقارير المخزنية</h2>
        <Button size="sm" variant="outline" onClick={() => exportToCSV('stock-report', stockRows)}>
          تصدير المخزون
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>حالات الطلبات</CardTitle>
          </CardHeader>
          <CardContent>
            <SimpleBarChart data={requestStatusData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>أرصدة المخزون</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item.id} className="flex items-center justify-between text-sm">
                  <span>{item.name}</span>
                  <Badge variant={item.availableQuantity < 10 ? 'warning' : 'success'}>
                    {item.availableQuantity}/{item.totalQuantity}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>جلسات الجرد</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-1 text-sm">
            {stocktaking.map((s) => (
              <li key={s.id}>
                {s.name} — {s.date} — {s.approved ? 'معتمد' : 'قيد الاعتماد'}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
