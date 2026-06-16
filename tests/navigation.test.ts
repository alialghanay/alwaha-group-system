import { describe, it, expect } from 'vitest';
import { getNavForRole } from '@/lib/navigation';

describe('getNavForRole', () => {
  it('returns admin items', () => {
    const items = getNavForRole('admin');
    expect(items.some((i) => i.href === '/admin/users')).toBe(true);
    expect(items.some((i) => i.href === '/decorator/events')).toBe(false);
  });

  it('returns decorator items', () => {
    const items = getNavForRole('decorator');
    expect(items.some((i) => i.href === '/decorator/requests')).toBe(true);
  });
});
