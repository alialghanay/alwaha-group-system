'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { useDataStore } from '@/lib/data-store';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function DecoratorRequestsPage() {
  const { user } = useAuth();
  const { events, items, categories, requests, addRequest } = useDataStore();
  const myEvents = events.filter((e) => e.decoratorId === user?.id && !e.archived);

  const [eventId, setEventId] = useState(myEvents[0]?.id ?? '');
  const [cart, setCart] = useState<{ itemId: string; quantity: number }[]>([]);
  const [selectedItem, setSelectedItem] = useState(items[0]?.id ?? '');
  const [quantity, setQuantity] = useState(1);

  const addToCart = () => {
    const item = items.find((i) => i.id === selectedItem);
    if (!item) return;
    const existing = cart.find((c) => c.itemId === selectedItem);
    if (existing) {
      setCart(cart.map((c) => (c.itemId === selectedItem ? { ...c, quantity: c.quantity + quantity } : c)));
    } else {
      setCart([...cart, { itemId: selectedItem, quantity }]);
    }
  };

  const submitRequest = () => {
    if (!eventId || cart.length === 0) return;
    addRequest({ eventId, decoratorId: user!.id, status: 'pending', items: cart });
    setCart([]);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">إنشاء طلب إعارة</h2>
      <Card>
        <CardHeader>
          <CardTitle>اختيار الحدث والأصناف</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">الحدث</label>
            <Select value={eventId} onChange={(e) => setEventId(e.target.value)}>
              {myEvents.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex gap-2">
            <Select value={selectedItem} onChange={(e) => setSelectedItem(e.target.value)}>
              {items.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name} (متاح: {i.availableQuantity})
                </option>
              ))}
            </Select>
            <Input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-24"
            />
            <Button type="button" onClick={addToCart}>
              إضافة
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>سلة الطلب</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>الصنف</Th>
                <Th>التصنيف</Th>
                <Th>الكمية</Th>
              </Tr>
            </Thead>
            <Tbody>
              {cart.map((line) => {
                const item = items.find((i) => i.id === line.itemId);
                return (
                  <Tr key={line.itemId}>
                    <Td>{item?.name}</Td>
                    <Td>{categories.find((c) => c.id === item?.categoryId)?.name}</Td>
                    <Td>{line.quantity}</Td>
                  </Tr>
                );
              })}
            </Tbody>
          </Table>
          <div className="mt-4 flex justify-end">
            <Button onClick={submitRequest} disabled={cart.length === 0}>
              إرسال الطلب
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>طلباتي السابقة</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>الحدث</Th>
                <Th>التاريخ</Th>
                <Th>الحالة</Th>
              </Tr>
            </Thead>
            <Tbody>
              {requests
                .filter((r) => r.decoratorId === user?.id)
                .map((r) => (
                  <Tr key={r.id}>
                    <Td>{events.find((e) => e.id === r.eventId)?.name}</Td>
                    <Td>{new Date(r.createdAt).toLocaleDateString('ar-LY')}</Td>
                    <Td>
                      <Badge variant={r.status === 'pending' ? 'warning' : r.status === 'returned' ? 'success' : 'default'}>
                        {r.status}
                      </Badge>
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
