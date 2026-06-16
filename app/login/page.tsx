'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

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
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">تسجيل الدخول</CardTitle>
          <p className="text-center text-sm text-muted-foreground">نظام إدارة المخازن - مجموعة الواحة</p>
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
            <Button type="submit" className="w-full">دخول</Button>
          </form>
          <div className="mt-4 text-xs text-muted-foreground">
            <p>حسابات تجريبية:</p>
            <ul className="list-inside list-disc">
              <li>admin@alwaha.ly</li>
              <li>sara@alwaha.ly</li>
              <li>khaled@alwaha.ly</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
