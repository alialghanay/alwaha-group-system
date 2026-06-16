'use client';

import { useState } from 'react';
import { useDataStore } from '@/lib/data-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import { Modal } from '@/components/ui/modal';

export default function EventsPage() {
  const { events, users, addEvent, updateEvent } = useDataStore();
  const decorators = users.filter((u) => u.role === 'decorator');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', date: '', location: '', client: '', decoratorId: decorators[0]?.id ?? '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addEvent({ ...form, archived: false });
    setOpen(false);
    setForm({ name: '', date: '', location: '', client: '', decoratorId: decorators[0]?.id ?? '' });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">إدارة الأحداث</h2>
        <Button onClick={() => setOpen(true)}>+ حدث جديد</Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>قائمة الأحداث</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>الحدث</Th>
                <Th>التاريخ</Th>
                <Th>المكان</Th>
                <Th>العميل</Th>
                <Th>المهندس</Th>
                <Th>الحالة</Th>
              </Tr>
            </Thead>
            <Tbody>
              {events.map((event) => (
                <Tr key={event.id}>
                  <Td>{event.name}</Td>
                  <Td>{event.date}</Td>
                  <Td>{event.location}</Td>
                  <Td>{event.client}</Td>
                  <Td>{users.find((u) => u.id === event.decoratorId)?.name}</Td>
                  <Td>
                    <Button
                      variant={event.archived ? 'outline' : 'default'}
                      size="sm"
                      onClick={() => updateEvent(event.id, { archived: !event.archived })}
                    >
                      {event.archived ? 'مؤرشف' : 'نشط'}
                    </Button>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </CardContent>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="إضافة حدث جديد">
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input placeholder="اسم الحدث" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          <Input placeholder="المكان" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
          <Input placeholder="العميل" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} required />
          <Select value={form.decoratorId} onChange={(e) => setForm({ ...form, decoratorId: e.target.value })} required>
            {decorators.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </Select>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              إلغاء
            </Button>
            <Button type="submit">حفظ</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
