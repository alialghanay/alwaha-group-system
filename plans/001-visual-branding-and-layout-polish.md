# Plan 001: Visual Branding and Layout Polish

**Written against commit:** `6437cfa`

**Goal:** Apply Alwaha Group Co branding to the client-side prototype by adding a proper Arabic font (Tajawal), using the company logo from `docs/logo.jpeg`, adding web-sourced placeholder images for items/categories, and improving the overall page structure and visual hierarchy.

**Scope:**
- In scope: `app/layout.tsx`, `app/globals.css`, `app/login/page.tsx`, `app/dashboard/page.tsx`, `components/layout/sidebar.tsx`, `components/layout/header.tsx`, `app/storekeeper/items/page.tsx`, `app/storekeeper/categories/page.tsx`, `next.config.ts`, `public/logo.jpeg`.
- Out of scope: data models, auth logic, test logic changes beyond any required snapshot updates, backend API integration, new features/pages.

**Verification commands:**
- `bun run lint`
- `bun run test --run`
- `bun run build`

---

## Context

The current prototype uses the Latin **Geist** font family even though the UI is Arabic/RTL. The company logo exists at `docs/logo.jpeg` but is not used anywhere. Pages are functional but visually plain — no branded header, no imagery, and limited visual hierarchy. This plan brings the prototype closer to a presentation-ready demo that can be delivered alongside the PDF proposal.

**Current state excerpts:**

`app/layout.tsx` currently loads Geist only:

```tsx
import { Geist, Geist_Mono } from "next/font/google";
// ...
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
```

`app/globals.css` applies Geist to the body:

```css
body {
  font-family: var(--font-geist-sans), system-ui, ...;
}
```

`components/layout/sidebar.tsx` shows plain text branding:

```tsx
<div className="border-b border-border p-4">
  <h1 className="text-lg font-bold text-primary">مجموعة الواحة</h1>
  <p className="text-xs text-muted-foreground">نظام إدارة المخازن</p>
</div>
```

`app/login/page.tsx` is a simple centered card with no logo or background.

---

## Step 1: Copy Logo to Public Assets

**Files:**
- Read: `docs/logo.jpeg`
- Create: `public/logo.jpeg` (copy of the above)

**Action:** Copy `docs/logo.jpeg` to `public/logo.jpeg` so Next.js can serve it at `/logo.jpeg`.

**Verification:**

```bash
ls -la public/logo.jpeg
```

Expected: file exists with same size as `docs/logo.jpeg`.

---

## Step 2: Add Tajawal Arabic Font

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

**Action:** Load **Tajawal** from Google Fonts via `next/font/google`, expose it as a CSS variable, and make it the default Arabic body font. Keep Geist Mono for code/monospace use only.

In `app/layout.tsx`, replace the font imports and variables:

```tsx
import type { Metadata } from "next";
import { Tajawal, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import { DataStoreProvider } from "@/lib/data-store";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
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
      className={`${tajawal.variable} ${geistMono.variable} h-full antialiased`}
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

In `app/globals.css`, update the font-family assignment and add the font variable to the theme:

```css
@theme inline {
  /* existing color tokens ... */
  --font-sans: var(--font-tajawal);
  --font-mono: var(--font-geist-mono);
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-tajawal), system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
```

**Verification:**

```bash
bun run dev
```

Open the app in a browser; inspect the `<body>` element. Expected: computed font-family includes "Tajawal" (or the fallback if the font is still loading), and Arabic text renders with Tajawal.

---

## Step 3: Create a Web Image Asset Helper

**Files:**
- Create: `components/ui/app-image.tsx`

**Action:** Create a small wrapper around a standard `<img>` tag for external placeholder images. Using a plain `<img>` avoids `next/image` static-export complexity and domain allow-listing for prototype purposes.

Create `components/ui/app-image.tsx`:

```tsx
import { cn } from "@/lib/utils";

interface AppImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}

export function AppImage({ src, alt, className, width, height }: AppImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={cn("object-cover", className)}
      loading="lazy"
    />
  );
}
```

**Verification:**

```bash
bun run lint
```

Expected: no lint errors.

---

## Step 4: Improve the Login Page

**Files:**
- Modify: `app/login/page.tsx`

**Action:** Add the logo, a subtle branded background, and better spacing/typography. Keep the existing form logic.

Replace `app/login/page.tsx`:

```tsx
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
```

**Verification:**

```bash
bun run lint
bun run build
```

Expected: login page renders with logo, gradient background, and Tajawal typography. Build succeeds.

---

## Step 5: Improve the Sidebar and Header

**Files:**
- Modify: `components/layout/sidebar.tsx`
- Modify: `components/layout/header.tsx`

**Action:** Replace the plain text sidebar header with the logo and company name, and improve the header with a cleaner user-info layout.

Replace the branding block in `components/layout/sidebar.tsx`:

```tsx
<div className="border-b border-border p-4">
  <div className="flex items-center gap-3">
    <AppImage
      src="/logo.jpeg"
      alt="Al Waha Group"
      width={40}
      height={40}
      className="h-10 w-10 rounded-md"
    />
    <div>
      <h1 className="text-base font-bold leading-tight text-primary">مجموعة الواحة</h1>
      <p className="text-xs text-muted-foreground">نظام إدارة المخازن</p>
    </div>
  </div>
</div>
```

Add the import at the top of `components/layout/sidebar.tsx`:

```tsx
import { AppImage } from '@/components/ui/app-image';
```

Replace `components/layout/header.tsx`:

```tsx
'use client';

import { useAuth } from '@/lib/auth';
import { RoleSwitcher } from './role-switcher';
import { LogOut } from 'lucide-react';

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="no-print flex items-center justify-between border-b border-border bg-card px-4 py-3 shadow-sm">
      <div className="flex items-center gap-4">
        <RoleSwitcher />
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-semibold">{user?.name}</p>
          <p className="text-xs text-muted-foreground">{user?.email}</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-1 rounded-md p-2 text-sm text-destructive transition-colors hover:bg-destructive/10"
          title="خروج"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">خروج</span>
        </button>
      </div>
    </header>
  );
}
```

**Verification:**

```bash
bun run lint
```

Expected: no lint errors. Sidebar shows logo and company name; header shows name, email, and logout button.

---

## Step 6: Improve the Dashboard Home Page

**Files:**
- Modify: `app/dashboard/page.tsx`

**Action:** Add a welcome banner and richer stat cards with icons and subtle backgrounds.

Replace `app/dashboard/page.tsx`:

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

const statStyles = [
  { icon: Calendar, color: 'bg-blue-100 text-blue-700' },
  { icon: Package, color: 'bg-emerald-100 text-emerald-700' },
  { icon: ClipboardList, color: 'bg-amber-100 text-amber-700' },
  { icon: AlertCircle, color: 'bg-rose-100 text-rose-700' },
];

export default function DashboardPage() {
  const { role, user } = useAuth();
  const { events, items, requests } = useDataStore();

  const stats = [
    { label: 'الأحداث النشطة', value: events.filter((e) => !e.archived).length },
    { label: 'الأصناف', value: items.length },
    { label: 'طلبات الإعارة', value: requests.length },
    { label: 'طلبات قيد المراجعة', value: requests.filter((r) => r.status === 'pending').length },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-gradient-to-l from-primary/20 to-primary/5 p-6 shadow-sm">
        <h2 className="text-2xl font-bold">{roleTitles[role]}</h2>
        <p className="mt-1 text-muted-foreground">مرحبًا {user?.name}، هذه نظرة عامة سريعة على النظام.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const { icon: Icon, color } = statStyles[index];
          return (
            <Card key={stat.label} className="overflow-hidden">
              <CardContent className="flex items-center gap-4 p-5">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${color}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
```

**Verification:**

```bash
bun run lint
```

Expected: dashboard shows welcome banner and horizontal stat cards with colored icon circles.

---

## Step 7: Add Images to Item and Category Pages

**Files:**
- Modify: `app/storekeeper/items/page.tsx`
- Modify: `app/storekeeper/categories/page.tsx`

**Action:** Show placeholder web images for items and categories. Use deterministic placeholder URLs so they remain stable across reloads (e.g., based on item/category ID or name).

For `app/storekeeper/items/page.tsx`, add an image column:

```tsx
import { AppImage } from '@/components/ui/app-image';

// inside the table row:
<Tr key={item.id}>
  <Td>
    <AppImage
      src={`https://placehold.co/60x60/0f766e/ffffff?text=${encodeURIComponent(item.name.slice(0, 2))}`}
      alt={item.name}
      width={40}
      height={40}
      className="h-10 w-10 rounded-md"
    />
  </Td>
  <Td className="font-medium">{item.name}</Td>
  {/* ... rest of columns ... */}
</Tr>
```

Add a matching `<Th>الصورة</Th>` in the table header.

For `app/storekeeper/categories/page.tsx`, render category cards with images instead of a plain table:

```tsx
import { AppImage } from '@/components/ui/app-image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// replace the table with a grid of cards:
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
```

**Verification:**

```bash
bun run lint
bun run build
```

Expected: items table shows image thumbnails; categories page shows image cards. Static export succeeds (plain `<img>` tags do not require image-domain config).

---

## Step 8: Final Verification

**Action:** Run the full verification suite after all changes.

```bash
bun install
bun run lint
bun run test --run
bun run build
```

Expected:
- `bun run lint` — no errors
- `bun run test --run` — 4 test files, 5 tests passed (tests should be unaffected; if snapshots exist and fail, update them)
- `bun run build` — static export completes and `dist/` contains updated HTML with Tajawal font, logo, and images

---

## Done Criteria

- [ ] `public/logo.jpeg` exists and is identical to `docs/logo.jpeg`.
- [ ] `app/layout.tsx` loads Tajawal with Arabic subset and applies the CSS variable.
- [ ] `app/globals.css` sets `--font-sans` to Tajawal and the body `font-family` to Tajawal.
- [ ] Login page displays the logo, gradient background, and improved typography.
- [ ] Sidebar displays the logo and company name in a clean row.
- [ ] Header displays user name, email, and a logout button with icon.
- [ ] Dashboard home page has a welcome banner and richer stat cards.
- [ ] Items page shows image thumbnails; categories page shows image cards.
- [ ] `bun run lint`, `bun run test --run`, and `bun run build` all pass.

---

## Test Plan

- Existing tests (`tests/auth.test.tsx`, `tests/data-store.test.tsx`, `tests/navigation.test.ts`, `tests/types.test.ts`) should continue to pass without modification.
- If any test snapshots fail due to DOM changes, update only the affected snapshots after confirming the visual change is intentional.
- Manual verification: open `/login`, `/dashboard`, `/storekeeper/items`, and `/storekeeper/categories` in a browser and confirm branding and layout improvements render correctly in RTL.

---

## Maintenance Notes

- The Tajawal font variable is now the source of truth for Arabic typography. Future UI components should continue to use Tailwind's `font-sans` (which maps to `--font-sans`) rather than hardcoding font names.
- `public/logo.jpeg` should be replaced with a higher-resolution or final logo when available from the client; until then, the copy from `docs/logo.jpeg` is the canonical asset.
- The `<AppImage>` helper uses plain `<img>` tags, which keeps static export simple. If the project later moves to a real backend with image uploads, migrate to `next/image` with `unoptimized: true` for static export or configure a proper image loader.
- Web placeholder images come from `placehold.co`. If that service becomes unavailable, replace the base URL in `items/page.tsx` and `categories/page.tsx` with another placeholder service or local placeholders in `public/`.
