'use client';

import { useDataStore } from '@/lib/data-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function ItemsPage() {
  const { items, categories } = useDataStore();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">الأصناف المخزنية</h2>
      <Card>
        <CardHeader>
          <CardTitle>قائمة الأصناف</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>الصنف</Th>
                <Th>الكود</Th>
                <Th>التصنيف</Th>
                <Th>الكمية الإجمالية</Th>
                <Th>المتاح</Th>
              </Tr>
            </Thead>
            <Tbody>
              {items.map((item) => (
                <Tr key={item.id}>
                  <Td className="font-medium">{item.name}</Td>
                  <Td>{item.code}</Td>
                  <Td>{categories.find((c) => c.id === item.categoryId)?.name}</Td>
                  <Td>{item.totalQuantity}</Td>
                  <Td>
                    <Badge variant={item.availableQuantity < 10 ? 'warning' : 'success'}>
                      {item.availableQuantity}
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
