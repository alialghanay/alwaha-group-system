import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DataStoreProvider } from '@/lib/data-store';

describe('DataStoreProvider', () => {
  it('renders children', () => {
    render(
      <DataStoreProvider>
        <div data-testid="store-child">Store</div>
      </DataStoreProvider>
    );
    expect(screen.getByTestId('store-child')).toBeInTheDocument();
  });
});
