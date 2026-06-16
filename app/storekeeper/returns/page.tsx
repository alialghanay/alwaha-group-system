'use client';

import { useState } from 'react';
import { useDataStore } from '@/lib/data-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import type { DamageType, RequestStatus } from '@/lib/types';

export default function ReturnsPage() {
  const { requests, events, items, updateRequest, processReturn } = useDataStore();
  const [selectedRequest, setSelectedRequest] = useState('');
  const [returns, setReturns] = useState<Record<string, number>>({});
  const [lost, setLost] = useState<Record<string, number>>({});
  const [damaged, setDamaged] = useState<Record<string, { quantity: number; type: DamageType }>>({});

  const exitedRequests = requests.filter((r) => r.status === 'exited');
  const currentRequest = exitedRequests.find((r) => r.id === selectedRequest);

  const handleSubmit = () => {
    if (!currentRequest) return;
    processReturn(currentRequest.id, {
      requestId: currentRequest.id,
      returnedItems: Object.entries(returns).map(([itemId, quantity]) => ({ itemId, quantity })),
      lostItems: Object.entries(lost).map(([itemId, quantity]) => ({ itemId, quantity })),
      damagedItems: Object.entries(damaged).map(([itemId, d]) => ({ itemId, quantity: d.quantity, damageType: d.type })),
    });
    updateRequest(currentRequest.id, { status: 'returned' as RequestStatus });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">المرتجعات والتالف والمفقود</h2>
      <Card>
        <CardHeader>
          <CardTitle>اختيار الطلب</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedRequest} onChange={(e) => setSelectedRequest(e.target.value)}>
            <option value="">اختر طلبًا</option>
            {exitedRequests.map((r) => (
              <option key={r.id} value={r.id}>
                {events.find((e) => e.id === r.eventId)?.name}
              </option>
            ))}
          </Select>
        </CardContent>
      </Card>

      {currentRequest && (
        <Card>
          <CardHeader>
            <CardTitle>توثيق حالة الأصناف</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <Thead>
                <Tr>
                  <Th>الصنف</Th>
                  <Th>مستلم</Th>
                  <Th>مفقود</Th>
                  <Th>تالف</Th>
                  <Th>نوع التلف</Th>
                </Tr>
              </Thead>
              <Tbody>
                {currentRequest.items.map((line) => {
                  const item = items.find((i) => i.id === line.itemId);
                  return (
                    <Tr key={line.itemId}>
                      <Td>{item?.name}</Td>
                      <Td>
                        <Input
                          type="number"
                          min={0}
                          max={line.quantity}
                          value={returns[line.itemId] ?? 0}
                          onChange={(e) => setReturns({ ...returns, [line.itemId]: Number(e.target.value) })}
                        />
                      </Td>
                      <Td>
                        <Input
                          type="number"
                          min={0}
                          value={lost[line.itemId] ?? 0}
                          onChange={(e) => setLost({ ...lost, [line.itemId]: Number(e.target.value) })}
                        />
                      </Td>
                      <Td>
                        <Input
                          type="number"
                          min={0}
                          value={damaged[line.itemId]?.quantity ?? 0}
                          onChange={(e) =>
                            setDamaged({
                              ...damaged,
                              [line.itemId]: { ...damaged[line.itemId], quantity: Number(e.target.value), type: damaged[line.itemId]?.type ?? 'partial' },
                            })
                          }
                        />
                      </Td>
                      <Td>
                        <Select
                          value={damaged[line.itemId]?.type ?? 'partial'}
                          onChange={(e) =>
                            setDamaged({
                              ...damaged,
                              [line.itemId]: { ...damaged[line.itemId], quantity: damaged[line.itemId]?.quantity ?? 0, type: e.target.value as DamageType },
                            })
                          }
                        >
                          <option value="partial">جزئي</option>
                          <option value="total">كلي</option>
                        </Select>
                      </Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>
            <div className="mt-4 flex justify-end">
              <Button onClick={handleSubmit}>حفظ وإغلاق الطلب</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
