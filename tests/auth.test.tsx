import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AuthProvider, useAuth } from '@/lib/auth';

function RoleDisplay() {
  const { user, role } = useAuth();
  return (
    <div>
      <span data-testid="role">{role}</span>
      <span data-testid="user">{user?.name ?? 'none'}</span>
    </div>
  );
}

describe('AuthProvider', () => {
  it('provides default admin role', () => {
    render(
      <AuthProvider>
        <RoleDisplay />
      </AuthProvider>
    );
    expect(screen.getByTestId('role').textContent).toBe('admin');
    expect(screen.getByTestId('user').textContent).toBe('المسؤول');
  });
});
