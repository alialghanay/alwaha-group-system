'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AppImage } from '@/components/ui/app-image';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@alwaha.ly');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email)) {
      router.push('/dashboard');
    } else {
      setError('البريد الإلكتروني غير صحيح أو الحساب معطل');
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 to-background" />
      <Card className="w-full max-w-md border-2 border-primary/10 shadow-xl">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto w-32">
            <AppImage
              src="/logo.jpeg"
              alt="Al Waha Group"
              width={128}
              height={128}
              className="h-auto w-full"
            />
          </div>
          <div>
            <CardTitle className="text-2xl">نظام إدارة المخازن</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">شركة تنظيم وتجهيز الحفلات</p>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">البريد الإلكتروني</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@alwaha.ly"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">كلمة المرور</label>
              <Input type="password" defaultValue="password" placeholder="••••••••" />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full text-lg">دخول</Button>
          </form>
          <div className="mt-6 rounded-md bg-muted p-3 text-xs text-muted-foreground">
            <p className="mb-1 font-medium">حسابات تجريبية:</p>
            <ul className="grid grid-cols-1 gap-1">
              <li>admin@alwaha.ly — مسؤول</li>
              <li>sara@alwaha.ly — مهندس ديكور</li>
              <li>khaled@alwaha.ly — أمين مخزن</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
