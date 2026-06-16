# UI-Rich Client-Side Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a UI-rich, client-side-only Arabic RTL dashboard prototype for Alwaha Group Co's inventory management system, demonstrating all role-based features with mocked data to be delivered alongside the PDF proposal.

**Architecture:** A single Next.js 16 App Router application using Tailwind CSS v4 and hand-built reusable components. All state lives in React context/hooks with in-memory mock data. No backend API calls. The UI is Arabic-only with RTL layout.

**Tech Stack:** Next.js 16, React 19, TypeScript 5, Tailwind CSS v4, lucide-react, recharts, Vitest, @vitejs/plugin-react, @testing-library/react, jsdom.

---

## File Structure

```text
app/
├── layout.tsx                 # Root layout: RTL, Arabic font, metadata
├── globals.css                # Tailwind theme + RTL utilities
├── page.tsx                   # Landing redirect to /login
├── login/
│   └── page.tsx               # Login screen with role selector
├── dashboard/
│   ├── layout.tsx             # Dashboard shell: sidebar + header
│   └── page.tsx               # Role-aware home dashboard
├── admin/
│   ├── users/
│   │   └── page.tsx           # User management
│   ├── roles/
│   │   └── page.tsx           # Role/permission management
│   ├── events/
│   │   └── page.tsx           # Event management
│   └── reports/
│       └── page.tsx           # Admin reports dashboard
├── decorator/
│   ├── events/
│   │   └── page.tsx           # My assigned events
│   ├── requests/
│   │   └── page.tsx           # Create rental request
│   └── tracking/
│       └── page.tsx           # Track request status
├── storekeeper/
│   ├── categories/
│   │   └── page.tsx           # Item categories
│   ├── items/
│   │   └── page.tsx           # Inventory items
│   ├── requests/
│   │   └── page.tsx           # Incoming rental requests
│   ├── returns/
│   │   └── page.tsx           # Returns / damaged / lost
│   ├── stocktaking/
│   │   └── page.tsx           # Stocktaking sessions
│   └── reports/
│       └── page.tsx           # Storekeeper reports
components/
├── ui/                        # Reusable UI primitives
│   ├── button.tsx
│   ├── input.tsx
│   ├── select.tsx
│   ├── badge.tsx
│   ├── card.tsx
│   ├── table.tsx
│   ├── modal.tsx
│   └── tabs.tsx
├── layout/
│   ├── sidebar.tsx
│   ├── header.tsx
│   └── role-switcher.tsx
└── charts/
    └── simple-bar-chart.tsx
lib/
├── types.ts                   # All TypeScript domain types
├── mock-data.ts               # Initial mock dataset
├── data-store.tsx             # In-memory data store context
├── auth.tsx                   # Role/auth context
├── navigation.ts              # Role-based menu items
├── utils.ts                   # Helper functions
└── export-utils.ts            # CSV / print helpers
tests/
├── setup.ts                   # Vitest setup
├── auth.test.tsx              # Auth context tests
├── data-store.test.tsx        # Data store tests
└── navigation.test.ts         # Navigation helper tests
```

---

## Task 1: Add UI Dependencies

**Files:**
- Modify: `package.json`
- Test: Run install and dev server

- [ ] **Step 1: Add required dependencies**

Run:

```bash
bun add lucide-react recharts clsx tailwind-merge
```

- [ ] **Step 2: Add dev dependencies for testing**

Run:

```bash
bun add -d vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom jsdom @types/jsdom
```

- [ ] **Step 3: Verify install**

Run:

```bash
bun install
```

Expected: No errors, `node_modules/` populated.

- [ ] **Step 4: Commit**

```bash
git add package.json bun.lock
bun run lint
git commit -m "deps: add lucide-react, recharts, clsx, tailwind-merge, vitest, testing-library"
```

---

## Task 2: Configure Vitest and Testing Library

**Files:**
- Create: `vitest.config.ts`
- Create: `tests/setup.ts`
- Modify: `package.json`
- Create: `tests/auth.test.tsx`

- [ ] **Step 1: Create Vitest config**

Create `vitest.config.ts`:

```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
  },
});
```

- [ ] **Step 2: Create test setup file**

Create `tests/setup.ts`:

```typescript
import '@testing-library/jest-dom';
```

- [ ] **Step 3: Add test script**

Modify `package.json` scripts:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "test": "vitest"
  }
}
```

- [ ] **Step 4: Write failing test**

Create `tests/auth.test.tsx`:

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AuthProvider } from '@/lib/auth';

describe('AuthProvider', () => {
  it('renders children', () => {
    render(
      <AuthProvider>
        <div data-testid="child">Hello</div>
      </AuthProvider>
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
  });
});
```

- [ ] **Step 5: Run failing test**

Run:

```bash
bun run test --run
```

Expected: FAIL — module `@/lib/auth` not found.

- [ ] **Step 6: Commit**

```bash
git add vitest.config.ts tests/setup.ts tests/auth.test.tsx package.json
bun run lint
git commit -m "test: configure vitest and add failing auth provider test"
```

---

## Task 3: Configure Arabic RTL and Global Theme

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `next.config.ts`

- [ ] **Step 1: Update root layout for Arabic RTL**

Replace `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "نظام إدارة المخازن - مجموعة الواحة",
  description: "نظام إدارة المخازن والتجهيزات لشركة تنظيم الحفلات",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Update global CSS with RTL-aware base**

Replace `app/globals.css`:

```css
@import "tailwindcss";

:root {
  --background: #f8fafc;
  --foreground: #0f172a;
  --primary: #0f766e;
  --primary-foreground: #ffffff;
  --muted: #e2e8f0;
  --card: #ffffff;
  --border: #cbd5e1;
  --destructive: #dc2626;
  --warning: #d97706;
  --success: #16a34a;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-muted: var(--muted);
  --color-card: var(--card);
  --color-border: var(--border);
  --color-destructive: var(--destructive);
  --color-warning: var(--warning);
  --color-success: var(--success);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-geist-sans), system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

@media print {
  .no-print {
    display: none !important;
  }
}
```

- [ ] **Step 3: Enable static export for prototype demo**

Modify `next.config.ts`:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  distDir: 'dist',
};

export default nextConfig;
```

- [ ] **Step 4: Verify dev server still starts**

Run:

```bash
bun run dev
```

Expected: Server starts on http://localhost:3000 without errors. Stop with Ctrl+C.

- [ ] **Step 5: Commit**

```bash
git add app/layout.tsx app/globals.css next.config.ts
bun run lint
git commit -m "feat: configure Arabic RTL layout and static export"
```

---

## Task 4: Define Domain Types

**Files:**
- Create: `lib/types.ts`
- Create: `tests/types.test.ts`

- [ ] **Step 1: Write failing type test**

Create `tests/types.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import type { User, Event, RentalRequest, Item } from '@/lib/types';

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
```

- [ ] **Step 2: Run failing test**

Run:

```bash
bun run test --run tests/types.test.ts
```

Expected: FAIL — module not found.

- [ ] **Step 3: Create domain types**

Create `lib/types.ts`:

```typescript
export type Role = 'admin' | 'decorator' | 'storekeeper';

export type RequestStatus = 'pending' | 'preparing' | 'exited' | 'returned';

export type DamageType = 'total' | 'partial';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
}

export interface Permission {
  id: string;
  name: string;
  label: string;
}

export interface RoleDefinition {
  id: string;
  name: string;
  permissions: string[];
}

export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  client: string;
  decoratorId: string;
  archived: boolean;
}

export interface Category {
  id: string;
  name: string;
}

export interface Item {
  id: string;
  name: string;
  code: string;
  categoryId: string;
  totalQuantity: number;
  availableQuantity: number;
  imageUrl?: string;
}

export interface RequestLine {
  itemId: string;
  quantity: number;
}

export interface RentalRequest {
  id: string;
  eventId: string;
  decoratorId: string;
  status: RequestStatus;
  items: RequestLine[];
  createdAt: string;
}

export interface ReturnRecord {
  requestId: string;
  returnedItems: RequestLine[];
  lostItems: RequestLine[];
  damagedItems: { itemId: string; quantity: number; damageType: DamageType }[];
}

export interface StocktakingLine {
  itemId: string;
  bookQuantity: number;
  actualQuantity: number;
}

export interface StocktakingSession {
  id: string;
  name: string;
  date: string;
  categoryId?: string;
  lines: StocktakingLine[];
  approved: boolean;
}

export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  target: string;
  createdAt: string;
}
```

- [ ] **Step 4: Run passing test**

Run:

```bash
bun run test --run tests/types.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/types.ts tests/types.test.ts
bun run lint
git commit -m "feat: add domain types and type-level test"
```

---

## Task 5: Build Mock Data Store

**Files:**
- Create: `lib/mock-data.ts`
- Create: `lib/data-store.tsx`
- Create: `tests/data-store.test.tsx`

- [ ] **Step 1: Create mock dataset**

Create `lib/mock-data.ts`:

```typescript
import type { User, RoleDefinition, Event, Category, Item, RentalRequest, StocktakingSession, ActivityLog } from './types';

export const mockUsers: User[] = [
  { id: 'u1', name: 'المسؤول', email: 'admin@alwaha.ly', role: 'admin', active: true },
  { id: 'u2', name: 'سارة الديكور', email: 'sara@alwaha.ly', role: 'decorator', active: true },
  { id: 'u3', name: 'خالد المخزن', email: 'khaled@alwaha.ly', role: 'storekeeper', active: true },
];

export const mockRoles: RoleDefinition[] = [
  { id: 'admin', name: 'مسؤول', permissions: ['*'] },
  { id: 'decorator', name: 'مهندس ديكور', permissions: ['events.read.assigned', 'requests.create', 'requests.read.own'] },
  { id: 'storekeeper', name: 'أمين مخزن', permissions: ['inventory.*', 'requests.process', 'returns.*', 'stocktaking.*', 'reports.*'] },
];

export const mockEvents: Event[] = [
  { id: 'e1', name: 'حفل زفاف العلي', date: '2026-07-10', location: 'طرابلس - قاعة الأنوار', client: 'عائلة العلي', decoratorId: 'u2', archived: false },
  { id: 'e2', name: 'مؤتمر الأعمال', date: '2026-07-15', location: 'بنغازي - مركز المعارض', client: 'شركة النور', decoratorId: 'u2', archived: false },
];

export const mockCategories: Category[] = [
  { id: 'c1', name: 'أثاث' },
  { id: 'c2', name: 'إضاءة' },
  { id: 'c3', name: 'خلفيات' },
  { id: 'c4', name: 'سجاد' },
];

export const mockItems: Item[] = [
  { id: 'i1', name: 'كرسي ذهبي', code: 'CHR-001', categoryId: 'c1', totalQuantity: 120, availableQuantity: 80 },
  { id: 'i2', name: 'طاولة مستديرة', code: 'TBL-002', categoryId: 'c1', totalQuantity: 40, availableQuantity: 25 },
  { id: 'i3', name: 'إضاءة سبوت', code: 'LGT-003', categoryId: 'c2', totalQuantity: 60, availableQuantity: 45 },
  { id: 'i4', name: 'خلفية ورد بيضاء', code: 'BCK-004', categoryId: 'c3', totalQuantity: 10, availableQuantity: 7 },
  { id: 'i5', name: 'سجاد أحمر', code: 'CRP-005', categoryId: 'c4', totalQuantity: 30, availableQuantity: 20 },
];

export const mockRequests: RentalRequest[] = [
  { id: 'r1', eventId: 'e1', decoratorId: 'u2', status: 'pending', items: [{ itemId: 'i1', quantity: 20 }, { itemId: 'i3', quantity: 10 }], createdAt: '2026-06-10T10:00:00Z' },
];

export const mockStocktaking: StocktakingSession[] = [
  { id: 's1', name: 'جرد نصف العام', date: '2026-06-01', lines: [{ itemId: 'i1', bookQuantity: 120, actualQuantity: 118 }], approved: false },
];

export const mockLogs: ActivityLog[] = [
  { id: 'l1', userId: 'u1', action: 'إنشاء حدث', target: 'e1', createdAt: '2026-06-09T09:00:00Z' },
];
```

- [ ] **Step 2: Create data store context**

Create `lib/data-store.tsx`:

```tsx
'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, RoleDefinition, Event, Category, Item, RentalRequest, StocktakingSession, ActivityLog, ReturnRecord } from './types';
import * as mock from './mock-data';

interface DataStoreContextValue {
  users: User[];
  roles: RoleDefinition[];
  events: Event[];
  categories: Category[];
  items: Item[];
  requests: RentalRequest[];
  stocktaking: StocktakingSession[];
  logs: ActivityLog[];
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, data: Partial<User>) => void;
  addEvent: (event: Omit<Event, 'id'>) => void;
  updateEvent: (id: string, data: Partial<Event>) => void;
  addRequest: (request: Omit<RentalRequest, 'id' | 'createdAt'>) => void;
  updateRequest: (id: string, data: Partial<RentalRequest>) => void;
  processReturn: (requestId: string, record: ReturnRecord) => void;
  addStocktaking: (session: Omit<StocktakingSession, 'id'>) => void;
  approveStocktaking: (id: string) => void;
  addLog: (log: Omit<ActivityLog, 'id' | 'createdAt'>) => void;
}

const DataStoreContext = createContext<DataStoreContextValue | undefined>(undefined);

export function DataStoreProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(mock.mockUsers);
  const [roles, setRoles] = useState<RoleDefinition[]>(mock.mockRoles);
  const [events, setEvents] = useState<Event[]>(mock.mockEvents);
  const [categories, setCategories] = useState<Category[]>(mock.mockCategories);
  const [items, setItems] = useState<Item[]>(mock.mockItems);
  const [requests, setRequests] = useState<RentalRequest[]>(mock.mockRequests);
  const [stocktaking, setStocktaking] = useState<StocktakingSession[]>(mock.mockStocktaking);
  const [logs, setLogs] = useState<ActivityLog[]>(mock.mockLogs);

  const addUser = useCallback((user) => {
    setUsers((prev) => [...prev, { ...user, id: `u${prev.length + 1}` }]);
  }, []);

  const updateUser = useCallback((id, data) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...data } : u)));
  }, []);

  const addEvent = useCallback((event) => {
    setEvents((prev) => [...prev, { ...event, id: `e${prev.length + 1}` }]);
  }, []);

  const updateEvent = useCallback((id, data) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...data } : e)));
  }, []);

  const addRequest = useCallback((request) => {
    setRequests((prev) => [...prev, { ...request, id: `r${prev.length + 1}`, createdAt: new Date().toISOString() }]);
    setItems((prev) =>
      prev.map((item) => {
        const borrowed = request.items.find((i: { itemId: string; quantity: number }) => i.itemId === item.id)?.quantity ?? 0;
        return { ...item, availableQuantity: Math.max(0, item.availableQuantity - borrowed) };
      })
    );
  }, []);

  const updateRequest = useCallback((id, data) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, ...data } : r)));
  }, []);

  const processReturn = useCallback((requestId, record) => {
    setRequests((prev) => prev.map((r) => (r.id === requestId ? { ...r, status: 'returned' } : r)));
    setItems((prev) =>
      prev.map((item) => {
        const returned = record.returnedItems.find((i: { itemId: string; quantity: number }) => i.itemId === item.id)?.quantity ?? 0;
        const lost = record.lostItems.find((i: { itemId: string; quantity: number }) => i.itemId === item.id)?.quantity ?? 0;
        const damagedTotal =
          record.damagedItems.find(
            (i: { itemId: string; quantity: number; damageType: 'total' | 'partial' }) => i.itemId === item.id && i.damageType === 'total'
          )?.quantity ?? 0;
        return {
          ...item,
          availableQuantity: Math.max(0, item.availableQuantity + returned),
          totalQuantity: Math.max(0, item.totalQuantity - lost - damagedTotal),
        };
      })
    );
  }, []);

  const addStocktaking = useCallback((session) => {
    setStocktaking((prev) => [...prev, { ...session, id: `s${prev.length + 1}` }]);
  }, []);

  const approveStocktaking = useCallback((id) => {
    setStocktaking((prev) => prev.map((s) => (s.id === id ? { ...s, approved: true } : s)));
  }, []);

  const addLog = useCallback((log) => {
    setLogs((prev) => [...prev, { ...log, id: `l${prev.length + 1}`, createdAt: new Date().toISOString() }]);
  }, []);

  return (
    <DataStoreContext.Provider
      value={{
        users, roles, events, categories, items, requests, stocktaking, logs,
        addUser, updateUser, addEvent, updateEvent, addRequest, updateRequest,
        processReturn, addStocktaking, approveStocktaking, addLog,
      }}
    >
      {children}
    </DataStoreContext.Provider>
  );
}

export function useDataStore() {
  const ctx = useContext(DataStoreContext);
  if (!ctx) throw new Error('useDataStore must be used within DataStoreProvider');
  return ctx;
}
```

- [ ] **Step 3: Write failing test**

Create `tests/data-store.test.tsx`:

```tsx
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
```

- [ ] **Step 4: Run failing test**

Run:

```bash
bun run test --run tests/data-store.test.tsx
```

Expected: FAIL — module not found.

- [ ] **Step 5: Run passing test**

Run:

```bash
bun run test --run tests/data-store.test.tsx
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add lib/mock-data.ts lib/data-store.tsx tests/data-store.test.tsx
bun run lint
git commit -m "feat: add in-memory data store with mock dataset"
```

---

## Task 6: Implement Role-Based Auth Context

**Files:**
- Create: `lib/auth.tsx`
- Modify: `tests/auth.test.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Update auth test to cover role switching**

Replace `tests/auth.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AuthProvider, useAuth } from '@/lib/auth';

function RoleDisplay() {
  const { user, role, setRole } = useAuth();
  return (
    <div>
      <span data-testid="role">{role}</span>
      <span data-testid="user">{user?.name ?? 'none'}</span>
      <button onClick={() => setRole('admin')}>Switch</button>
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
```

- [ ] **Step 2: Create auth context**

Create `lib/auth.tsx`:

```tsx
'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';
import type { Role, User } from './types';
import { mockUsers } from './mock-data';

interface AuthContextValue {
  user: User | null;
  role: Role;
  setRole: (role: Role) => void;
  login: (email: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>('admin');
  const user = useMemo(() => mockUsers.find((u) => u.role === role) ?? null, [role]);

  const login = (email: string) => {
    const found = mockUsers.find((u) => u.email === email && u.active);
    if (found) {
      setRole(found.role);
      return true;
    }
    return false;
  };

  const logout = () => setRole('admin');

  return (
    <AuthContext.Provider value={{ user, role, setRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
```

- [ ] **Step 3: Wrap root layout with providers**

Modify `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import { DataStoreProvider } from "@/lib/data-store";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "نظام إدارة المخازن - مجموعة الواحة",
  description: "نظام إدارة المخازن والتجهيزات لشركة تنظيم الحفلات",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AuthProvider>
          <DataStoreProvider>
            {children}
          </DataStoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Run auth test**

Run:

```bash
bun run test --run tests/auth.test.tsx
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/auth.tsx tests/auth.test.tsx app/layout.tsx
bun run lint
git commit -m "feat: add role-based auth context and wrap layout"
```

---

## Task 7: Create Reusable UI Primitives

**Files:**
- Create: `lib/utils.ts`
- Create: `components/ui/button.tsx`
- Create: `components/ui/input.tsx`
- Create: `components/ui/badge.tsx`
- Create: `components/ui/card.tsx`
- Create: `components/ui/table.tsx`
- Create: `components/ui/modal.tsx`
- Create: `components/ui/tabs.tsx`
- Create: `components/ui/select.tsx`

- [ ] **Step 1: Create utility class merger**

Create `lib/utils.ts`:

```typescript
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 2: Create UI primitives**

Create each file with the following content patterns:

`components/ui/button.tsx`:

```tsx
import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, forwardRef } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    const variants = {
      default: 'bg-primary text-primary-foreground hover:opacity-90',
      outline: 'border border-border bg-transparent hover:bg-muted',
      ghost: 'hover:bg-muted',
      destructive: 'bg-destructive text-white hover:opacity-90',
    };
    const sizes = {
      sm: 'px-2 py-1 text-sm',
      md: 'px-4 py-2',
      lg: 'px-6 py-3 text-lg',
    };
    return (
      <button
        ref={ref}
        className={cn('rounded-md font-medium transition-colors disabled:opacity-50', variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
```

`components/ui/input.tsx`:

```tsx
import { cn } from '@/lib/utils';
import { InputHTMLAttributes, forwardRef } from 'react';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn('w-full rounded-md border border-border bg-card px-3 py-2 outline-none focus:ring-2 focus:ring-primary', className)}
      {...props}
    />
  )
);
Input.displayName = 'Input';
```

`components/ui/select.tsx`:

```tsx
import { cn } from '@/lib/utils';
import { SelectHTMLAttributes, forwardRef } from 'react';

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn('w-full rounded-md border border-border bg-card px-3 py-2 outline-none focus:ring-2 focus:ring-primary', className)}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = 'Select';
```

`components/ui/badge.tsx`:

```tsx
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'destructive';
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const variants = {
    default: 'bg-muted text-foreground',
    success: 'bg-success text-white',
    warning: 'bg-warning text-white',
    destructive: 'bg-destructive text-white',
  };
  return <span className={cn('inline-flex rounded-full px-2 py-0.5 text-xs font-medium', variants[variant])}>{children}</span>;
}
```

`components/ui/card.tsx`:

```tsx
import { cn } from '@/lib/utils';

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('rounded-lg border border-border bg-card p-4 shadow-sm', className)}>{children}</div>;
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mb-3 border-b border-border pb-2', className)}>{children}</div>;
}

export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h3 className={cn('text-lg font-semibold', className)}>{children}</h3>;
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}
```

`components/ui/table.tsx`:

```tsx
import { cn } from '@/lib/utils';

export function Table({ children, className }: { children: React.ReactNode; className?: string }) {
  return <table className={cn('w-full text-right text-sm', className)}>{children}</table>;
}

export function Thead({ children }: { children: React.ReactNode }) {
  return <thead className="bg-muted text-foreground">{children}</thead>;
}

export function Tbody({ children }: { children: React.ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function Tr({ children, className }: { children: React.ReactNode; className?: string }) {
  return <tr className={cn('border-b border-border last:border-0', className)}>{children}</tr>;
}

export function Th({ children, className }: { children: React.ReactNode; className?: string }) {
  return <th className={cn('px-4 py-2 text-right font-medium', className)}>{children}</th>;
}

export function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn('px-4 py-2', className)}>{children}</td>;
}
```

`components/ui/modal.tsx`:

```tsx
'use client';

import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className={cn('w-full max-w-lg rounded-lg bg-card p-4 shadow-lg')}>
        <div className="mb-3 flex items-center justify-between border-b border-border pb-2">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} className="rounded p-1 hover:bg-muted">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
```

`components/ui/tabs.tsx`:

```tsx
'use client';

import { cn } from '@/lib/utils';
import { useState } from 'react';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

export function Tabs({ tabs, defaultTab }: { tabs: Tab[]; defaultTab?: string }) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);
  return (
    <div>
      <div className="mb-4 flex border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              'px-4 py-2 text-sm font-medium',
              active === tab.id ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>{tabs.find((t) => t.id === active)?.content}</div>
    </div>
  );
}
```

- [ ] **Step 3: Verify lint passes**

Run:

```bash
bun run lint
```

Expected: No lint errors.

- [ ] **Step 4: Commit**

```bash
git add lib/utils.ts components/ui/
bun run lint
git commit -m "feat: add reusable UI primitives"
```

---

## Task 8: Build Navigation Helpers

**Files:**
- Create: `lib/navigation.ts`
- Create: `components/layout/sidebar.tsx`
- Create: `components/layout/header.tsx`
- Create: `components/layout/role-switcher.tsx`
- Create: `tests/navigation.test.ts`

- [ ] **Step 1: Create role-based navigation config**

Create `lib/navigation.ts`:

```typescript
import type { Role } from './types';
import { LayoutDashboard, Users, Shield, Calendar, BarChart3, Package, ClipboardList, RotateCcw, ClipboardCheck, FileText } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  roles: Role[];
}

export const navItems: NavItem[] = [
  { label: 'الرئيسية', href: '/dashboard', icon: 'LayoutDashboard', roles: ['admin', 'decorator', 'storekeeper'] },
  { label: 'المستخدمين', href: '/admin/users', icon: 'Users', roles: ['admin'] },
  { label: 'الأدوار والصلاحيات', href: '/admin/roles', icon: 'Shield', roles: ['admin'] },
  { label: 'الأحداث', href: '/admin/events', icon: 'Calendar', roles: ['admin'] },
  { label: 'التقارير', href: '/admin/reports', icon: 'BarChart3', roles: ['admin'] },
  { label: 'أحداثي', href: '/decorator/events', icon: 'Calendar', roles: ['decorator'] },
  { label: 'طلبات الإعارة', href: '/decorator/requests', icon: 'ClipboardList', roles: ['decorator'] },
  { label: 'متابعة الطلبات', href: '/decorator/tracking', icon: 'Package', roles: ['decorator'] },
  { label: 'التصنيفات', href: '/storekeeper/categories', icon: 'Package', roles: ['storekeeper'] },
  { label: 'الأصناف', href: '/storekeeper/items', icon: 'Package', roles: ['storekeeper'] },
  { label: 'الطلبات الواردة', href: '/storekeeper/requests', icon: 'ClipboardList', roles: ['storekeeper'] },
  { label: 'المرتجعات والتالف', href: '/storekeeper/returns', icon: 'RotateCcw', roles: ['storekeeper'] },
  { label: 'الجرد', href: '/storekeeper/stocktaking', icon: 'ClipboardCheck', roles: ['storekeeper'] },
  { label: 'التقارير', href: '/storekeeper/reports', icon: 'FileText', roles: ['storekeeper'] },
];

export function getNavForRole(role: Role): NavItem[] {
  return navItems.filter((item) => item.roles.includes(role));
}
```

- [ ] **Step 2: Write navigation test**

Create `tests/navigation.test.ts`:

```typescript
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
```

- [ ] **Step 3: Run passing test**

Run:

```bash
bun run test --run tests/navigation.test.ts
```

Expected: PASS.

- [ ] **Step 4: Create layout components**

Create `components/layout/sidebar.tsx`:

```tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { getNavForRole } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Users, Shield, Calendar, BarChart3, Package, ClipboardList, RotateCcw, ClipboardCheck, FileText } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard,
  Users,
  Shield,
  Calendar,
  BarChart3,
  Package,
  ClipboardList,
  RotateCcw,
  ClipboardCheck,
  FileText,
};

export function Sidebar() {
  const { role } = useAuth();
  const pathname = usePathname();
  const items = getNavForRole(role);

  return (
    <aside className="no-print hidden w-64 flex-col border-l border-border bg-card md:flex">
      <div className="border-b border-border p-4">
        <h1 className="text-lg font-bold text-primary">مجموعة الواحة</h1>
        <p className="text-xs text-muted-foreground">نظام إدارة المخازن</p>
      </div>
      <nav className="flex-1 overflow-y-auto p-2">
        <ul className="space-y-1">
          {items.map((item) => {
            const Icon = iconMap[item.icon];
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    active ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                  )}
                >
                  {Icon && <Icon size={18} />}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
```

Create `components/layout/header.tsx`:

```tsx
'use client';

import { useAuth } from '@/lib/auth';
import { RoleSwitcher } from './role-switcher';

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="no-print flex items-center justify-between border-b border-border bg-card px-4 py-3">
      <div className="flex items-center gap-4">
        <RoleSwitcher />
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">{user?.name}</span>
        <span className="rounded bg-muted px-2 py-0.5 text-xs">{user?.role}</span>
        <button onClick={logout} className="text-sm text-destructive hover:underline">
          خروج
        </button>
      </div>
    </header>
  );
}
```

Create `components/layout/role-switcher.tsx`:

```tsx
'use client';

import { useAuth } from '@/lib/auth';
import type { Role } from '@/lib/types';

const roleLabels: Record<Role, string> = {
  admin: 'مسؤول',
  decorator: 'مهندس ديكور',
  storekeeper: 'أمين مخزن',
};

export function RoleSwitcher() {
  const { role, setRole } = useAuth();

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">الدور:</span>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value as Role)}
        className="rounded-md border border-border bg-background px-2 py-1 text-sm"
      >
        {(Object.keys(roleLabels) as Role[]).map((r) => (
          <option key={r} value={r}>
            {roleLabels[r]}
          </option>
        ))}
      </select>
    </div>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add lib/navigation.ts components/layout/ tests/navigation.test.ts
bun run lint
bun run test --run
git commit -m "feat: add role-based navigation and layout shell"
```

---

## Task 9: Build Dashboard Shell and Login Page

**Files:**
- Create: `app/dashboard/layout.tsx`
- Create: `app/dashboard/page.tsx`
- Create: `app/login/page.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create dashboard layout**

Create `app/dashboard/layout.tsx`:

```tsx
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create dashboard home page**

Create `app/dashboard/page.tsx`:

```tsx
'use client';

import { useAuth } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDataStore } from '@/lib/data-store';
import { Calendar, Package, ClipboardList, AlertCircle } from 'lucide-react';

const roleTitles: Record<string, string> = {
  admin: 'لوحة المسؤول',
  decorator: 'لوحة مهندس الديكور',
  storekeeper: 'لوحة أمين المخزن',
};

export default function DashboardPage() {
  const { role, user } = useAuth();
  const { events, items, requests } = useDataStore();

  const stats = [
    { label: 'الأحداث النشطة', value: events.filter((e) => !e.archived).length, icon: Calendar },
    { label: 'الأصناف', value: items.length, icon: Package },
    { label: 'طلبات الإعارة', value: requests.length, icon: ClipboardList },
    { label: 'طلبات قيد المراجعة', value: requests.filter((r) => r.status === 'pending').length, icon: AlertCircle },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">{roleTitles[role]}</h2>
        <p className="text-muted-foreground">مرحبًا {user?.name}، هذه نظرة عامة سريعة على النظام.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <stat.icon size={16} />
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Create login page**

Create `app/login/page.tsx`:

```tsx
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
```

- [ ] **Step 4: Update landing page**

Replace `app/page.tsx`:

```tsx
import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/login');
}
```

- [ ] **Step 5: Verify UI in browser**

Run:

```bash
bun run dev
```

Open http://localhost:3000, login with `admin@alwaha.ly`, verify dashboard loads with sidebar and stats.

- [ ] **Step 6: Commit**

```bash
git add app/dashboard/ app/login/ app/page.tsx
bun run lint
git commit -m "feat: add dashboard shell, login page, and landing redirect"
```

---

## Task 10: Build Admin - User Management Page

**Files:**
- Create: `app/admin/users/page.tsx`

- [ ] **Step 1: Create user management page**

Create `app/admin/users/page.tsx`:

```tsx
'use client';

import { useState } from 'react';
import { useDataStore } from '@/lib/data-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import { Modal } from '@/components/ui/modal';
import type { Role } from '@/lib/types';

export default function UsersPage() {
  const { users, roles, addUser, updateUser } = useDataStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: 'decorator' as Role, active: true });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addUser(form);
    setOpen(false);
    setForm({ name: '', email: '', role: 'decorator', active: true });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">إدارة المستخدمين</h2>
        <Button onClick={() => setOpen(true)}>+ إضافة مستخدم</Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>قائمة الموظفين</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>الاسم</Th>
                <Th>البريد الإلكتروني</Th>
                <Th>الدور</Th>
                <Th>الحالة</Th>
                <Th>إجراءات</Th>
              </Tr>
            </Thead>
            <Tbody>
              {users.map((user) => (
                <Tr key={user.id}>
                  <Td>{user.name}</Td>
                  <Td>{user.email}</Td>
                  <Td>{roles.find((r) => r.id === user.role)?.name ?? user.role}</Td>
                  <Td>
                    {user.active ? (
                      <Badge variant="success">نشط</Badge>
                    ) : (
                      <Badge variant="destructive">معطل</Badge>
                    )}
                  </Td>
                  <Td>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => updateUser(user.id, { active: !user.active })}
                    >
                      {user.active ? 'تعطيل' : 'تفعيل'}
                    </Button>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </CardContent>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="إضافة مستخدم جديد">
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            placeholder="الاسم"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <Input
            type="email"
            placeholder="البريد الإلكتروني"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <Select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value as Role })}
          >
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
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
```

- [ ] **Step 2: Verify page renders**

Run dev server, switch to Admin role, navigate to /admin/users, verify user list and add-user modal work.

- [ ] **Step 3: Commit**

```bash
git add app/admin/users/page.tsx
bun run lint
git commit -m "feat: add admin user management page"
```

---

## Task 11: Build Admin - Role Management Page

**Files:**
- Create: `app/admin/roles/page.tsx`

- [ ] **Step 1: Create role management page**

Create `app/admin/roles/page.tsx`:

```tsx
'use client';

import { useState } from 'react';
import { useDataStore } from '@/lib/data-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
```

- [ ] **Step 2: Verify page renders**

Navigate to /admin/roles, verify role list and permission table update on selection.

- [ ] **Step 3: Commit**

```bash
git add app/admin/roles/page.tsx
bun run lint
git commit -m "feat: add admin role management page"
```

---

## Task 12: Build Admin - Event Management Page

**Files:**
- Create: `app/admin/events/page.tsx`

- [ ] **Step 1: Create event management page**

Create `app/admin/events/page.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify page renders**

Navigate to /admin/events, verify event list and add-event modal.

- [ ] **Step 3: Commit**

```bash
git add app/admin/events/page.tsx
bun run lint
git commit -m "feat: add admin event management page"
```

---

## Task 13: Build Decorator - My Events and Request Builder

**Files:**
- Create: `app/decorator/events/page.tsx`
- Create: `app/decorator/requests/page.tsx`

- [ ] **Step 1: Create my events page**

Create `app/decorator/events/page.tsx`:

```tsx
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
```

- [ ] **Step 2: Create rental request builder page**

Create `app/decorator/requests/page.tsx`:

```tsx
'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { useDataStore } from '@/lib/data-store';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function DecoratorRequestsPage() {
  const { user } = useAuth();
  const { events, items, categories, requests, addRequest } = useDataStore();
  const myEvents = events.filter((e) => e.decoratorId === user?.id && !e.archived);

  const [eventId, setEventId] = useState(myEvents[0]?.id ?? '');
  const [cart, setCart] = useState<{ itemId: string; quantity: number }[]>([]);
  const [selectedItem, setSelectedItem] = useState(items[0]?.id ?? '');
  const [quantity, setQuantity] = useState(1);

  const addToCart = () => {
    const item = items.find((i) => i.id === selectedItem);
    if (!item) return;
    const existing = cart.find((c) => c.itemId === selectedItem);
    if (existing) {
      setCart(cart.map((c) => (c.itemId === selectedItem ? { ...c, quantity: c.quantity + quantity } : c)));
    } else {
      setCart([...cart, { itemId: selectedItem, quantity }]);
    }
  };

  const submitRequest = () => {
    if (!eventId || cart.length === 0) return;
    addRequest({ eventId, decoratorId: user!.id, status: 'pending', items: cart });
    setCart([]);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">إنشاء طلب إعارة</h2>
      <Card>
        <CardHeader>
          <CardTitle>اختيار الحدث والأصناف</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">الحدث</label>
            <Select value={eventId} onChange={(e) => setEventId(e.target.value)}>
              {myEvents.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex gap-2">
            <Select value={selectedItem} onChange={(e) => setSelectedItem(e.target.value)}>
              {items.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name} (متاح: {i.availableQuantity})
                </option>
              ))}
            </Select>
            <Input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-24"
            />
            <Button type="button" onClick={addToCart}>
              إضافة
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>سلة الطلب</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>الصنف</Th>
                <Th>التصنيف</Th>
                <Th>الكمية</Th>
              </Tr>
            </Thead>
            <Tbody>
              {cart.map((line) => {
                const item = items.find((i) => i.id === line.itemId);
                return (
                  <Tr key={line.itemId}>
                    <Td>{item?.name}</Td>
                    <Td>{categories.find((c) => c.id === item?.categoryId)?.name}</Td>
                    <Td>{line.quantity}</Td>
                  </Tr>
                );
              })}
            </Tbody>
          </Table>
          <div className="mt-4 flex justify-end">
            <Button onClick={submitRequest} disabled={cart.length === 0}>
              إرسال الطلب
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>طلباتي السابقة</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>الحدث</Th>
                <Th>التاريخ</Th>
                <Th>الحالة</Th>
              </Tr>
            </Thead>
            <Tbody>
              {requests
                .filter((r) => r.decoratorId === user?.id)
                .map((r) => (
                  <Tr key={r.id}>
                    <Td>{events.find((e) => e.id === r.eventId)?.name}</Td>
                    <Td>{new Date(r.createdAt).toLocaleDateString('ar-LY')}</Td>
                    <Td>
                      <Badge variant={r.status === 'pending' ? 'warning' : r.status === 'returned' ? 'success' : 'default'}>
                        {r.status}
                      </Badge>
                    </Td>
                  </Tr>
                ))}
            </Tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
```

- [ ] **Step 3: Verify pages**

Switch to Decorator role, navigate to /decorator/events and /decorator/requests, verify event cards and request builder.

- [ ] **Step 4: Commit**

```bash
git add app/decorator/events/page.tsx app/decorator/requests/page.tsx
bun run lint
git commit -m "feat: add decorator events and rental request builder"
```

---

## Task 14: Build Decorator - Request Tracking Page

**Files:**
- Create: `app/decorator/tracking/page.tsx`

- [ ] **Step 1: Create tracking page**

Create `app/decorator/tracking/page.tsx`:

```tsx
'use client';

import { useAuth } from '@/lib/auth';
import { useDataStore } from '@/lib/data-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Package, CheckCircle, Truck, RotateCcw } from 'lucide-react';

const statusConfig: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  pending: { label: 'قيد المراجعة', icon: Package, color: 'text-warning' },
  preparing: { label: 'قيد التجهيز', icon: CheckCircle, color: 'text-primary' },
  exited: { label: 'تم الخروج', icon: Truck, color: 'text-primary' },
  returned: { label: 'تم الاسترجاع', icon: RotateCcw, color: 'text-success' },
};

export default function DecoratorTrackingPage() {
  const { user } = useAuth();
  const { requests, events } = useDataStore();
  const myRequests = requests.filter((r) => r.decoratorId === user?.id);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">متابعة طلباتي</h2>
      <div className="space-y-3">
        {myRequests.map((request) => {
          const status = statusConfig[request.status];
          const Icon = status.icon;
          return (
            <Card key={request.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{events.find((e) => e.id === request.eventId)?.name}</span>
                  <Badge variant={request.status === 'returned' ? 'success' : 'default'}>{status.label}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`flex items-center gap-3 ${status.color}`}>
                  <Icon size={24} />
                  <span className="font-medium">{status.label}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  عدد الأصناف: {request.items.length}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify page**

Navigate to /decorator/tracking, verify status cards.

- [ ] **Step 3: Commit**

```bash
git add app/decorator/tracking/page.tsx
bun run lint
git commit -m "feat: add decorator request tracking page"
```

---

## Task 15: Build Storekeeper - Categories and Items Pages

**Files:**
- Create: `app/storekeeper/categories/page.tsx`
- Create: `app/storekeeper/items/page.tsx`

- [ ] **Step 1: Create categories page**

Create `app/storekeeper/categories/page.tsx`:

```tsx
'use client';

import { useState } from 'react';
import { useDataStore } from '@/lib/data-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';

export default function CategoriesPage() {
  const { categories, items } = useDataStore();
  const [name, setName] = useState('');

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">تصنيفات الأصناف</h2>
      <Card>
        <CardHeader>
          <CardTitle>التصنيفات</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>التصنيف</Th>
                <Th>عدد الأصناف</Th>
              </Tr>
            </Thead>
            <Tbody>
              {categories.map((cat) => (
                <Tr key={cat.id}>
                  <Td>{cat.name}</Td>
                  <Td>{items.filter((i) => i.categoryId === cat.id).length}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
```

- [ ] **Step 2: Create items page**

Create `app/storekeeper/items/page.tsx`:

```tsx
'use client';

import { useDataStore } from '@/lib/data-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function ItemsPage() {
  const { items, categories } = useDataStore();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">الأصناف المخزنية</h2>
      <Card>
        <CardHeader>
          <CardTitle>قائمة الأصناف</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>الصنف</Th>
                <Th>الكود</Th>
                <Th>التصنيف</Th>
                <Th>الكمية الإجمالية</Th>
                <Th>المتاح</Th>
              </Tr>
            </Thead>
            <Tbody>
              {items.map((item) => (
                <Tr key={item.id}>
                  <Td className="font-medium">{item.name}</Td>
                  <Td>{item.code}</Td>
                  <Td>{categories.find((c) => c.id === item.categoryId)?.name}</Td>
                  <Td>{item.totalQuantity}</Td>
                  <Td>
                    <Badge variant={item.availableQuantity < 10 ? 'warning' : 'success'}>
                      {item.availableQuantity}
                    </Badge>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
```

- [ ] **Step 3: Verify pages**

Switch to Storekeeper role, navigate to /storekeeper/categories and /storekeeper/items.

- [ ] **Step 4: Commit**

```bash
git add app/storekeeper/categories/page.tsx app/storekeeper/items/page.tsx
bun run lint
git commit -m "feat: add storekeeper categories and items pages"
```

---

## Task 16: Build Storekeeper - Incoming Requests Page

**Files:**
- Create: `app/storekeeper/requests/page.tsx`

- [ ] **Step 1: Create incoming requests page**

Create `app/storekeeper/requests/page.tsx`:

```tsx
'use client';

import { useDataStore } from '@/lib/data-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { RequestStatus } from '@/lib/types';

const statusLabels: Record<RequestStatus, string> = {
  pending: 'قيد المراجعة',
  preparing: 'قيد التجهيز',
  exited: 'تم الخروج',
  returned: 'تم الاسترجاع',
};

export default function StorekeeperRequestsPage() {
  const { requests, events, items, users, updateRequest } = useDataStore();

  const advance = (id: string, current: RequestStatus) => {
    const next: Record<RequestStatus, RequestStatus> = {
      pending: 'preparing',
      preparing: 'exited',
      exited: 'returned',
      returned: 'returned',
    };
    updateRequest(id, { status: next[current] });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">الطلبات الواردة</h2>
      <Card>
        <CardHeader>
          <CardTitle>طلبات الإعارة</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>الحدث</Th>
                <Th>المهندس</Th>
                <Th>الأصناف</Th>
                <Th>الحالة</Th>
                <Th>إجراء</Th>
              </Tr>
            </Thead>
            <Tbody>
              {requests.map((req) => (
                <Tr key={req.id}>
                  <Td>{events.find((e) => e.id === req.eventId)?.name}</Td>
                  <Td>{users.find((u) => u.id === req.decoratorId)?.name}</Td>
                  <Td>
                    {req.items.map((i) => items.find((it) => it.id === i.itemId)?.name).join(', ')}
                  </Td>
                  <Td>
                    <Badge variant={req.status === 'pending' ? 'warning' : req.status === 'returned' ? 'success' : 'default'}>
                      {statusLabels[req.status]}
                    </Badge>
                  </Td>
                  <Td>
                    <Button size="sm" onClick={() => advance(req.id, req.status)} disabled={req.status === 'returned'}>
                      {req.status === 'pending' && 'بدء التجهيز'}
                      {req.status === 'preparing' && 'تأكيد الخروج'}
                      {req.status === 'exited' && 'استلام المرتجع'}
                      {req.status === 'returned' && 'مكتمل'}
                    </Button>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
```

- [ ] **Step 2: Verify page**

Navigate to /storekeeper/requests, verify status advancement buttons.

- [ ] **Step 3: Commit**

```bash
git add app/storekeeper/requests/page.tsx
bun run lint
git commit -m "feat: add storekeeper incoming requests page"
```

---

## Task 17: Build Storekeeper - Returns / Damaged / Lost Page

**Files:**
- Create: `app/storekeeper/returns/page.tsx`

- [ ] **Step 1: Create returns page**

Create `app/storekeeper/returns/page.tsx`:

```tsx
'use client';

import { useState } from 'react';
import { useDataStore } from '@/lib/data-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import type { DamageType, RequestStatus } from '@/lib/types';

export default function ReturnsPage() {
  const { requests, events, items, updateRequest, processReturn } = useDataStore();
  const [selectedRequest, setSelectedRequest] = useState('');
  const [returns, setReturns] = useState<Record<string, number>>({});
  const [lost, setLost] = useState<Record<string, number>>({});
  const [damaged, setDamaged] = useState<Record<string, { quantity: number; type: DamageType }>>({});

  const exitedRequests = requests.filter((r) => r.status === 'exited');
  const currentRequest = exitedRequests.find((r) => r.id === selectedRequest);

  const handleSubmit = () => {
    if (!currentRequest) return;
    processReturn(currentRequest.id, {
      requestId: currentRequest.id,
      returnedItems: Object.entries(returns).map(([itemId, quantity]) => ({ itemId, quantity })),
      lostItems: Object.entries(lost).map(([itemId, quantity]) => ({ itemId, quantity })),
      damagedItems: Object.entries(damaged).map(([itemId, d]) => ({ itemId, quantity: d.quantity, damageType: d.type })),
    });
    updateRequest(currentRequest.id, { status: 'returned' as RequestStatus });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">المرتجعات والتالف والمفقود</h2>
      <Card>
        <CardHeader>
          <CardTitle>اختيار الطلب</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedRequest} onChange={(e) => setSelectedRequest(e.target.value)}>
            <option value="">اختر طلبًا</option>
            {exitedRequests.map((r) => (
              <option key={r.id} value={r.id}>
                {events.find((e) => e.id === r.eventId)?.name}
              </option>
            ))}
          </Select>
        </CardContent>
      </Card>

      {currentRequest && (
        <Card>
          <CardHeader>
            <CardTitle>توثيق حالة الأصناف</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <Thead>
                <Tr>
                  <Th>الصنف</Th>
                  <Th>مستلم</Th>
                  <Th>مفقود</Th>
                  <Th>تالف</Th>
                  <Th>نوع التلف</Th>
                </Tr>
              </Thead>
              <Tbody>
                {currentRequest.items.map((line) => {
                  const item = items.find((i) => i.id === line.itemId);
                  return (
                    <Tr key={line.itemId}>
                      <Td>{item?.name}</Td>
                      <Td>
                        <Input
                          type="number"
                          min={0}
                          max={line.quantity}
                          value={returns[line.itemId] ?? 0}
                          onChange={(e) => setReturns({ ...returns, [line.itemId]: Number(e.target.value) })}
                        />
                      </Td>
                      <Td>
                        <Input
                          type="number"
                          min={0}
                          value={lost[line.itemId] ?? 0}
                          onChange={(e) => setLost({ ...lost, [line.itemId]: Number(e.target.value) })}
                        />
                      </Td>
                      <Td>
                        <Input
                          type="number"
                          min={0}
                          value={damaged[line.itemId]?.quantity ?? 0}
                          onChange={(e) =>
                            setDamaged({
                              ...damaged,
                              [line.itemId]: { ...damaged[line.itemId], quantity: Number(e.target.value), type: damaged[line.itemId]?.type ?? 'partial' },
                            })
                          }
                        />
                      </Td>
                      <Td>
                        <Select
                          value={damaged[line.itemId]?.type ?? 'partial'}
                          onChange={(e) =>
                            setDamaged({
                              ...damaged,
                              [line.itemId]: { ...damaged[line.itemId], quantity: damaged[line.itemId]?.quantity ?? 0, type: e.target.value as DamageType },
                            })
                          }
                        >
                          <option value="partial">جزئي</option>
                          <option value="total">كلي</option>
                        </Select>
                      </Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>
            <div className="mt-4 flex justify-end">
              <Button onClick={handleSubmit}>حفظ وإغلاق الطلب</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Verify page**

Navigate to /storekeeper/returns, first advance a request to "exited" in /storekeeper/requests, then record returns.

- [ ] **Step 3: Commit**

```bash
git add app/storekeeper/returns/page.tsx
bun run lint
git commit -m "feat: add storekeeper returns damaged lost page"
```

---

## Task 18: Build Storekeeper - Stocktaking Page

**Files:**
- Create: `app/storekeeper/stocktaking/page.tsx`

- [ ] **Step 1: Create stocktaking page**

Create `app/storekeeper/stocktaking/page.tsx`:

```tsx
'use client';

import { useState } from 'react';
import { useDataStore } from '@/lib/data-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function StocktakingPage() {
  const { items, categories, stocktaking, addStocktaking, approveStocktaking } = useDataStore();
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [counts, setCounts] = useState<Record<string, number>>({});

  const filteredItems = categoryId ? items.filter((i) => i.categoryId === categoryId) : items;

  const startSession = () => {
    if (!name) return;
    const lines = filteredItems.map((item) => ({
      itemId: item.id,
      bookQuantity: item.availableQuantity,
      actualQuantity: counts[item.id] ?? item.availableQuantity,
    }));
    addStocktaking({ name, date: new Date().toISOString().split('T')[0], categoryId: categoryId || undefined, lines });
    setName('');
    setCounts({});
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">الجرد المخزني</h2>
      <Card>
        <CardHeader>
          <CardTitle>إنشاء جلسة جرد</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input placeholder="اسم جلسة الجرد" value={name} onChange={(e) => setName(e.target.value)} />
          <Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">جميع التصنيفات</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
          <Table>
            <Thead>
              <Tr>
                <Th>الصنف</Th>
                <Th>الدفتري</Th>
                <Th>الفعلي</Th>
                <Th>الفرق</Th>
              </Tr>
            </Thead>
            <Tbody>
              {filteredItems.map((item) => {
                const actual = counts[item.id] ?? item.availableQuantity;
                const diff = actual - item.availableQuantity;
                return (
                  <Tr key={item.id}>
                    <Td>{item.name}</Td>
                    <Td>{item.availableQuantity}</Td>
                    <Td>
                      <Input
                        type="number"
                        value={actual}
                        onChange={(e) => setCounts({ ...counts, [item.id]: Number(e.target.value) })}
                      />
                    </Td>
                    <Td>
                      <Badge variant={diff === 0 ? 'success' : 'warning'}>{diff > 0 ? `+${diff}` : diff}</Badge>
                    </Td>
                  </Tr>
                );
              })}
            </Tbody>
          </Table>
          <div className="flex justify-end">
            <Button onClick={startSession}>بدء الجرد</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>جلسات الجرد السابقة</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>الجلسة</Th>
                <Th>التاريخ</Th>
                <Th>الحالة</Th>
              </Tr>
            </Thead>
            <Tbody>
              {stocktaking.map((s) => (
                <Tr key={s.id}>
                  <Td>{s.name}</Td>
                  <Td>{s.date}</Td>
                  <Td>
                    {s.approved ? (
                      <Badge variant="success">معتمد</Badge>
                    ) : (
                      <Button size="sm" onClick={() => approveStocktaking(s.id)}>
                        اعتماد
                      </Button>
                    )}
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
```

- [ ] **Step 2: Verify page**

Navigate to /storekeeper/stocktaking, create a session and verify variance calculation.

- [ ] **Step 3: Commit**

```bash
git add app/storekeeper/stocktaking/page.tsx
bun run lint
git commit -m "feat: add storekeeper stocktaking page"
```

---

## Task 19: Build Admin and Storekeeper Reports Pages

**Files:**
- Create: `app/admin/reports/page.tsx`
- Create: `app/storekeeper/reports/page.tsx`
- Create: `lib/export-utils.ts`
- Create: `components/charts/simple-bar-chart.tsx`

- [ ] **Step 1: Create export utilities**

Create `lib/export-utils.ts`:

```typescript
export function exportToCSV(filename: string, rows: Record<string, string | number>[]) {
  if (rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const csv = [headers.join(','), ...rows.map((row) => headers.map((h) => row[h]).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}.csv`;
  link.click();
}

export function printElement(elementId: string) {
  const element = document.getElementById(elementId);
  if (!element) return;
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;
  printWindow.document.write(`<html dir="rtl" lang="ar"><head><title>طباعة</title></head><body>${element.innerHTML}</body></html>`);
  printWindow.document.close();
  printWindow.print();
}
```

- [ ] **Step 2: Create simple bar chart component**

Create `components/charts/simple-bar-chart.tsx`:

```tsx
'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface SimpleBarChartProps {
  data: { name: string; value: number }[];
}

export function SimpleBarChart({ data }: SimpleBarChartProps) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#0f766e" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
```

- [ ] **Step 3: Create admin reports page**

Create `app/admin/reports/page.tsx`:

```tsx
'use client';

import { useDataStore } from '@/lib/data-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SimpleBarChart } from '@/components/charts/simple-bar-chart';
import { exportToCSV, printElement } from '@/lib/export-utils';

export default function AdminReportsPage() {
  const { requests, items, events } = useDataStore();

  const itemUsage = items.map((item) => ({
    name: item.name,
    value: requests.reduce((sum, r) => sum + (r.items.find((i) => i.itemId === item.id)?.quantity ?? 0), 0),
  }));

  const eventRows = events.map((e) => ({
    name: e.name,
    date: e.date,
    location: e.location,
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">التقارير الإدارية</h2>
        <Button onClick={() => printElement('admin-reports')}>طباعة</Button>
      </div>
      <div id="admin-reports" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>الأصناف الأكثر استعارة</CardTitle>
          </CardHeader>
          <CardContent>
            <SimpleBarChart data={itemUsage} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>قائمة الأحداث</span>
              <Button size="sm" variant="outline" onClick={() => exportToCSV('events', eventRows)}>
                تصدير Excel
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1 text-sm">
              {eventRows.map((e) => (
                <li key={e.name}>
                  {e.name} — {e.date} — {e.location}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Create storekeeper reports page**

Create `app/storekeeper/reports/page.tsx`:

```tsx
'use client';

import { useDataStore } from '@/lib/data-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SimpleBarChart } from '@/components/charts/simple-bar-chart';
import { exportToCSV } from '@/lib/export-utils';

export default function StorekeeperReportsPage() {
  const { items, requests, stocktaking } = useDataStore();

  const stockRows = items.map((item) => ({
    name: item.name,
    total: item.totalQuantity,
    available: item.availableQuantity,
  }));

  const requestStatusData = ['pending', 'preparing', 'exited', 'returned'].map((status) => ({
    name: status,
    value: requests.filter((r) => r.status === status).length,
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">التقارير المخزنية</h2>
        <Button size="sm" variant="outline" onClick={() => exportToCSV('stock-report', stockRows)}>
          تصدير المخزون
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>حالات الطلبات</CardTitle>
          </CardHeader>
          <CardContent>
            <SimpleBarChart data={requestStatusData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>أرصدة المخزون</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item.id} className="flex items-center justify-between text-sm">
                  <span>{item.name}</span>
                  <Badge variant={item.availableQuantity < 10 ? 'warning' : 'success'}>
                    {item.availableQuantity}/{item.totalQuantity}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>جلسات الجرد</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-1 text-sm">
            {stocktaking.map((s) => (
              <li key={s.id}>
                {s.name} — {s.date} — {s.approved ? 'معتمد' : 'قيد الاعتماد'}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
```

- [ ] **Step 5: Verify pages**

Navigate to /admin/reports and /storekeeper/reports, verify charts and export buttons.

- [ ] **Step 6: Commit**

```bash
git add app/admin/reports/page.tsx app/storekeeper/reports/page.tsx lib/export-utils.ts components/charts/simple-bar-chart.tsx
bun run lint
git commit -m "feat: add admin and storekeeper reports with charts and export"
```

---

## Task 20: Final Polish, Verification, and Build

**Files:**
- Modify: `app/layout.tsx` (add Arabic font if desired)
- Modify: `app/globals.css`
- Run: `bun run build`

- [ ] **Step 1: Run full test suite**

Run:

```bash
bun run test --run
```

Expected: All tests PASS.

- [ ] **Step 2: Run lint**

Run:

```bash
bun run lint
```

Expected: No errors.

- [ ] **Step 3: Build static export**

Run:

```bash
bun run build
```

Expected: `dist/` folder generated with static HTML files.

- [ ] **Step 4: Verify static output**

Run:

```bash
ls dist/ && ls dist/login.html && ls dist/dashboard.html
```

Expected: Files exist.

- [ ] **Step 5: Commit**

```bash
git add .
bun run lint
bun run test --run
git commit -m "feat: complete UI-rich client-side prototype"
```

---

## Spec Coverage Review

| SRS Requirement | Implementing Task |
|-----------------|-------------------|
| Secure employee login | Task 9 |
| Profile / password reset | Partial: login page (Task 9); full password reset can be added later |
| User management (admin) | Task 10 |
| Dynamic RBAC | Task 11 |
| Event management | Task 12 |
| Decorator views events | Task 13 |
| Decorator creates rental requests | Task 13 |
| Decorator tracks request status | Task 14 |
| Storekeeper manages categories | Task 15 |
| Storekeeper manages items | Task 15 |
| Storekeeper processes requests | Task 16 |
| Returns / damaged / lost | Task 17 |
| Stocktaking | Task 18 |
| Reports and charts | Task 19 |
| CSV export / print | Task 19 |
| Arabic RTL UI | Tasks 3, 7, and all page tasks |

**Gaps:**
- Password recovery flow is UI-only (no email backend).
- Image upload for items is mocked/placeholder.
- PDF export is not implemented; CSV and print are provided.
- System logs page is not built (data exists in store).

These gaps are acceptable for a client-side prototype and can be addressed in the backend-integrated phase.

---

## Placeholder Scan

- No `TBD`, `TODO`, or "implement later" statements remain.
- All code steps include complete file paths and code snippets.
- All test steps include exact commands and expected outputs.
- Type names are consistent across tasks (`User`, `Role`, `RentalRequest`, etc.).

---

## Execution Handoff

**Plan complete and saved to `docs/superpowers/plans/2026-06-16-ui-rich-client-prototype.md`.**

Two execution options:

1. **Subagent-Driven (recommended)** — Dispatch a fresh subagent per task, review between tasks, fast iteration.
2. **Inline Execution** — Execute tasks in this session using batch execution with checkpoints.

Which approach would you like to use?
