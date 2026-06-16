'use client';

import { useAuth } from '@/lib/auth';
import { useDataStore } from '@/lib/data-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Package, CheckCircle, Truck, RotateCcw } from 'lucide-react';

const statusConfig: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  pending: { label: 'قيد المراجعة', icon: Package, color: 'text-warning' },
  preparing: { label: 'قيد التجهيز', icon: CheckCircle, color: 'text-primary' },
  exited: { label: 'تم الخروج', icon: Truck, color: 'text-primary' },
  returned: { label: 'تم الاسترجاع', icon: RotateCcw, color: 'text-success' },
};

export default function DecoratorTrackingPage() {
  const { user } = useAuth();
  const { requests, events } = useDataStore();
  const myRequests = requests.filter((r) => r.decoratorId === user?.id);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">متابعة طلباتي</h2>
      <div className="space-y-3">
        {myRequests.map((request) => {
          const status = statusConfig[request.status];
          const Icon = status.icon;
          return (
            <Card key={request.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{events.find((e) => e.id === request.eventId)?.name}</span>
                  <Badge variant={request.status === 'returned' ? 'success' : 'default'}>{status.label}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`flex items-center gap-3 ${status.color}`}>
                  <Icon size={24} />
                  <span className="font-medium">{status.label}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  عدد الأصناف: {request.items.length}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
