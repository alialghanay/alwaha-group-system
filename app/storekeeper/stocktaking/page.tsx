'use client';

import { useState } from 'react';
import { useDataStore } from '@/lib/data-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function StocktakingPage() {
  const { items, categories, stocktaking, addStocktaking, approveStocktaking } = useDataStore();
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [counts, setCounts] = useState<Record<string, number>>({});

  const filteredItems = categoryId ? items.filter((i) => i.categoryId === categoryId) : items;

  const startSession = () => {
    if (!name) return;
    const lines = filteredItems.map((item) => ({
      itemId: item.id,
      bookQuantity: item.availableQuantity,
      actualQuantity: counts[item.id] ?? item.availableQuantity,
    }));
    addStocktaking({ name, date: new Date().toISOString().split('T')[0], categoryId: categoryId || undefined, lines, approved: false });
    setName('');
    setCounts({});
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">الجرد المخزني</h2>
      <Card>
        <CardHeader>
          <CardTitle>إنشاء جلسة جرد</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input placeholder="اسم جلسة الجرد" value={name} onChange={(e) => setName(e.target.value)} />
          <Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">جميع التصنيفات</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
          <Table>
            <Thead>
              <Tr>
                <Th>الصنف</Th>
                <Th>الدفتري</Th>
                <Th>الفعلي</Th>
                <Th>الفرق</Th>
              </Tr>
            </Thead>
            <Tbody>
              {filteredItems.map((item) => {
                const actual = counts[item.id] ?? item.availableQuantity;
                const diff = actual - item.availableQuantity;
                return (
                  <Tr key={item.id}>
                    <Td>{item.name}</Td>
                    <Td>{item.availableQuantity}</Td>
                    <Td>
                      <Input
                        type="number"
                        value={actual}
                        onChange={(e) => setCounts({ ...counts, [item.id]: Number(e.target.value) })}
                      />
                    </Td>
                    <Td>
                      <Badge variant={diff === 0 ? 'success' : 'warning'}>{diff > 0 ? `+${diff}` : diff}</Badge>
                    </Td>
                  </Tr>
                );
              })}
            </Tbody>
          </Table>
          <div className="flex justify-end">
            <Button onClick={startSession}>بدء الجرد</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>جلسات الجرد السابقة</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>الجلسة</Th>
                <Th>التاريخ</Th>
                <Th>الحالة</Th>
              </Tr>
            </Thead>
            <Tbody>
              {stocktaking.map((s) => (
                <Tr key={s.id}>
                  <Td>{s.name}</Td>
                  <Td>{s.date}</Td>
                  <Td>
                    {s.approved ? (
                      <Badge variant="success">معتمد</Badge>
                    ) : (
                      <Button size="sm" onClick={() => approveStocktaking(s.id)}>
                        اعتماد
                      </Button>
                    )}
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
