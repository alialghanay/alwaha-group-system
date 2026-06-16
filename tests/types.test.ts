import { describe, it, expect } from 'vitest';
import type { User } from '@/lib/types';

describe('types', () => {
  it('allows creating a user object', () => {
    const user: User = {
      id: 'u1',
      name: 'أحمد',
      email: 'ahmed@example.com',
      role: 'admin',
      active: true,
    };
    expect(user.role).toBe('admin');
  });
});
