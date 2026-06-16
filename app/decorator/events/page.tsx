'use client';

import { useAuth } from '@/lib/auth';
import { useDataStore } from '@/lib/data-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin } from 'lucide-react';

export default function DecoratorEventsPage() {
  const { user } = useAuth();
  const { events } = useDataStore();
  const myEvents = events.filter((e) => e.decoratorId === user?.id && !e.archived);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">أحداثي</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {myEvents.map((event) => (
          <Card key={event.id}>
            <CardHeader>
              <CardTitle>{event.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar size={16} />
                {event.date}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={16} />
                {event.location}
              </div>
              <p className="text-sm">العميل: {event.client}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
