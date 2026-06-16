'use client';

import { useState } from 'react';
import { useDataStore } from '@/lib/data-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const allPermissions = [
  { id: '*', label: 'جميع الصلاحيات' },
  { id: 'users.*', label: 'إدارة المستخدمين' },
  { id: 'roles.*', label: 'إدارة الأدوار' },
  { id: 'events.*', label: 'إدارة الأحداث' },
  { id: 'inventory.*', label: 'إدارة المخزون' },
  { id: 'requests.*', label: 'إدارة الطلبات' },
  { id: 'returns.*', label: 'إدارة المرتجعات' },
  { id: 'stocktaking.*', label: 'إدارة الجرد' },
  { id: 'reports.*', label: 'عرض التقارير' },
];

export default function RolesPage() {
  const { roles } = useDataStore();
  const [selectedRole, setSelectedRole] = useState(roles[0]?.id ?? '');
  const currentRole = roles.find((r) => r.id === selectedRole);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">الأدوار والصلاحيات</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>الأدوار</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {roles.map((role) => (
                <li key={role.id}>
                  <button
                    onClick={() => setSelectedRole(role.id)}
                    className={`w-full rounded-md px-3 py-2 text-right text-sm font-medium ${
                      selectedRole === role.id ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                    }`}
                  >
                    {role.name}
                  </button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>صلاحيات الدور: {currentRole?.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <Thead>
                <Tr>
                  <Th>الصلاحية</Th>
                  <Th>الحالة</Th>
                </Tr>
              </Thead>
              <Tbody>
                {allPermissions.map((perm) => {
                  const has = currentRole?.permissions.includes('*') || currentRole?.permissions.includes(perm.id);
                  return (
                    <Tr key={perm.id}>
                      <Td>{perm.label}</Td>
                      <Td>{has ? <Badge variant="success">ممنوحة</Badge> : <Badge variant="default">غير ممنوحة</Badge>}</Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
