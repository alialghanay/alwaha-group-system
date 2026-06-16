'use client';

import { useDataStore } from '@/lib/data-store';
import { Card, CardContent } from '@/components/ui/card';
import { AppImage } from '@/components/ui/app-image';

export default function CategoriesPage() {
  const { categories, items } = useDataStore();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">تصنيفات الأصناف</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => (
          <Card key={cat.id} className="overflow-hidden">
            <AppImage
              src={`https://placehold.co/300x160/0f766e/ffffff?text=${encodeURIComponent(cat.name)}`}
              alt={cat.name}
              width={300}
              height={160}
              className="h-32 w-full"
            />
            <CardContent className="p-4">
              <p className="text-lg font-semibold">{cat.name}</p>
              <p className="text-sm text-muted-foreground">{items.filter((i) => i.categoryId === cat.id).length} صنف</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
