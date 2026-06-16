'use client';

import { useDataStore } from '@/lib/data-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SimpleBarChart } from '@/components/charts/simple-bar-chart';
import { exportToCSV, printElement } from '@/lib/export-utils';

export default function AdminReportsPage() {
  const { requests, items, events } = useDataStore();

  const itemUsage = items.map((item) => ({
    name: item.name,
    value: requests.reduce((sum, r) => sum + (r.items.find((i) => i.itemId === item.id)?.quantity ?? 0), 0),
  }));

  const eventRows = events.map((e) => ({
    name: e.name,
    date: e.date,
    location: e.location,
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">التقارير الإدارية</h2>
        <Button onClick={() => printElement('admin-reports')}>طباعة</Button>
      </div>
      <div id="admin-reports" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>الأصناف الأكثر استعارة</CardTitle>
          </CardHeader>
          <CardContent>
            <SimpleBarChart data={itemUsage} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>قائمة الأحداث</span>
              <Button size="sm" variant="outline" onClick={() => exportToCSV('events', eventRows)}>
                تصدير Excel
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1 text-sm">
              {eventRows.map((e) => (
                <li key={e.name}>
                  {e.name} — {e.date} — {e.location}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
