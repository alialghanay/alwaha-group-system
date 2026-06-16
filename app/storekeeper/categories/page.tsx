'use client';

import { useDataStore } from '@/lib/data-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';

export default function CategoriesPage() {
  const { categories, items } = useDataStore();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">تصنيفات الأصناف</h2>
      <Card>
        <CardHeader>
          <CardTitle>التصنيفات</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>التصنيف</Th>
                <Th>عدد الأصناف</Th>
              </Tr>
            </Thead>
            <Tbody>
              {categories.map((cat) => (
                <Tr key={cat.id}>
                  <Td>{cat.name}</Td>
                  <Td>{items.filter((i) => i.categoryId === cat.id).length}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
