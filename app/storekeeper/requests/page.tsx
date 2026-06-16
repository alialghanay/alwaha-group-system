'use client';

import { useDataStore } from '@/lib/data-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { RequestStatus } from '@/lib/types';

const statusLabels: Record<RequestStatus, string> = {
  pending: 'قيد المراجعة',
  preparing: 'قيد التجهيز',
  exited: 'تم الخروج',
  returned: 'تم الاسترجاع',
};

export default function StorekeeperRequestsPage() {
  const { requests, events, items, users, updateRequest } = useDataStore();

  const advance = (id: string, current: RequestStatus) => {
    const next: Record<RequestStatus, RequestStatus> = {
      pending: 'preparing',
      preparing: 'exited',
      exited: 'returned',
      returned: 'returned',
    };
    updateRequest(id, { status: next[current] });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">الطلبات الواردة</h2>
      <Card>
        <CardHeader>
          <CardTitle>طلبات الإعارة</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>الحدث</Th>
                <Th>المهندس</Th>
                <Th>الأصناف</Th>
                <Th>الحالة</Th>
                <Th>إجراء</Th>
              </Tr>
            </Thead>
            <Tbody>
              {requests.map((req) => (
                <Tr key={req.id}>
                  <Td>{events.find((e) => e.id === req.eventId)?.name}</Td>
                  <Td>{users.find((u) => u.id === req.decoratorId)?.name}</Td>
                  <Td>
                    {req.items.map((i) => items.find((it) => it.id === i.itemId)?.name).join(', ')}
                  </Td>
                  <Td>
                    <Badge variant={req.status === 'pending' ? 'warning' : req.status === 'returned' ? 'success' : 'default'}>
                      {statusLabels[req.status]}
                    </Badge>
                  </Td>
                  <Td>
                    <Button size="sm" onClick={() => advance(req.id, req.status)} disabled={req.status === 'returned'}>
                      {req.status === 'pending' && 'بدء التجهيز'}
                      {req.status === 'preparing' && 'تأكيد الخروج'}
                      {req.status === 'exited' && 'استلام المرتجع'}
                      {req.status === 'returned' && 'مكتمل'}
                    </Button>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
