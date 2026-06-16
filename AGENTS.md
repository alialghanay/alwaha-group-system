# Agent Guide: alwaha-group-system

> This file is written for AI coding agents. It assumes no prior knowledge of the project. Use it before modifying code, adding dependencies, or running builds/tests.

## Project overview

`alwaha-group-system` is the frontend codebase for an **Inventory Management System** built for **Alwaha Group Co** (شركة تنظيم وتجهيز الحفلات), an event organization and equipment company. It was bootstrapped with `create-next-app` using the App Router and Tailwind CSS template. The system is a closed **Web Admin Dashboard** used only by authorized staff.

- **Client:** Alwaha Group Co (Ahmed Razam).
- **Vendor:** OCTOBITS team.
- **Domain:** Rental inventory tracking for events — furniture, lighting, backdrops, carpets, and accessories.
- **Runtime / framework:** Next.js `16.2.9` with React `19.2.4` and React DOM `19.2.4`.
- **Language:** TypeScript `^5` (strict mode enabled).
- **Styling:** Tailwind CSS `^4` with CSS-first configuration.
- **Package manager:** `bun` (lockfile is `bun.lock`).
- **Deployment target:** Standard Next.js / Vercel (no custom server or adapter configured).

> **⚠️ Next.js breaking changes warning (preserved from the original AGENTS.md):** This is NOT the Next.js you know. Next.js 16 has breaking changes — APIs, conventions, and file structure may all differ from older training data. Before writing any code, read the relevant guide in `node_modules/next/dist/docs/` and heed deprecation notices.

## Domain context

This system manages the lifecycle of rental inventory items across events. Read `docs/proposal.pdf` (source SRS) and `docs/prototype-plan.md` (derived execution plan) for the full requirements.

### User roles

- **Admin / Super Admin:** manages accounts, roles/permissions (Dynamic RBAC), events, and approves stocktaking reports.
- **Decorator (مهندس الديكور):** views assigned events and creates rental requests from available stock.
- **Storekeeper (أمين المخزن):** manages categories/items/stock, processes rental requests, records returns/damaged/lost items, runs stocktaking, and generates reports.

### Core entities

Events, Users/Roles/Permissions, Item Categories, Items, Rental Requests, Request Lines, Returns, Damaged Items, Lost Items, Stocktaking Sessions, and Reports.

### Architecture context

- This repository hosts the **frontend only**: a Next.js App Router dashboard that communicates with a separate **Laravel RESTful API** backend.
- The backend API and database (PostgreSQL or MySQL) are not in this repo.
- The UI is **dashboard-only**; there is no public site, no mobile app, and no customer portal in scope.
- The primary interface language is **Arabic**; components should support RTL and Arabic labels.

## Project structure

```text
/
├── app/                    # Next.js App Router
│   ├── favicon.ico         # Default Next.js favicon
│   ├── globals.css         # Tailwind entry + theme tokens + base styles
│   ├── layout.tsx          # Root layout (Geist fonts, metadata, RTL Arabic)
│   └── page.tsx            # Home page (current single route)
├── components/             # Reusable UI and layout components
│   ├── layout/             # Shell components (sidebar, header, role-switcher)
│   └── ui/                 # Reusable UI primitives
├── docs/                   # Project documentation/assets
│   ├── logo.jpeg
│   ├── proposal.pdf        # Source SRS document (Arabic)
│   └── prototype-plan.md   # Derived system proposal / execution plan
├── lib/                    # Shared logic, contexts, types, and helpers
│   ├── auth.tsx            # Role-based auth context
│   ├── data-store.tsx      # In-memory mock data store context
│   ├── mock-data.ts        # Initial mock dataset
│   ├── navigation.ts       # Role-based navigation config
│   ├── types.ts            # Domain TypeScript types
│   └── utils.ts            # Utility helpers (cn class merger)
├── public/                 # Static assets served at the root path
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── tests/                  # Vitest + Testing Library tests
│   └── setup.ts            # Test setup (jest-dom matchers)
├── .next/                  # Next.js build output (gitignored)
├── AGENTS.md               # This file
├── CLAUDE.md               # Alias pointer to AGENTS.md
├── README.md               # Human-facing Next.js starter README
├── bun.lock                # Bun lockfile
├── eslint.config.mjs       # Flat ESLint config
├── next-env.d.ts           # Next.js ambient types (gitignored)
├── next.config.ts          # Next.js config (currently empty defaults)
├── package.json            # Dependencies and scripts
├── postcss.config.mjs      # PostCSS config for Tailwind v4
└── tsconfig.json           # TypeScript config with Next.js path alias
```

## Technology stack details

### Next.js and React

- Uses the **App Router** (`app/` directory).
- Root layout imports `next/font/google` and loads **Geist** and **Geist_Mono** fonts as CSS variables (`--font-geist-sans`, `--font-geist-mono`).
- `app/layout.tsx` sets `lang="ar"` and `dir="rtl"` for Arabic RTL and wraps children with `AuthProvider` and `DataStoreProvider`.
- `next.config.ts` is configured for static export (`output: 'export'`, `distDir: 'dist'`).

### TypeScript

- Configured in `tsconfig.json` with:
  - `strict: true`
  - `moduleResolution: "bundler"`
  - `jsx: "react-jsx"`
  - Path alias: `"@/*": ["./*"]`
- Included globs: `next-env.d.ts`, `**/*.ts`, `**/*.tsx`, `.next/types/**/*.ts`, `.next/dev/types/**/*.ts`, `**/*.mts`, `dist/types/**/*.ts`, `dist/dev/types/**/*.ts`.

### Tailwind CSS v4

- Configuration is **CSS-first**: there is no `tailwind.config.ts`.
- `app/globals.css` contains:
  - `@import "tailwindcss";`
  - `@theme inline { ... }` defining `--color-background`, `--color-foreground`, `--color-primary`, `--color-muted`, `--color-card`, `--color-border`, `--color-destructive`, `--color-warning`, `--color-success`, `--font-sans`, `--font-mono`.
  - Light mode tokens (`:root`) and a `print` media query to hide `.no-print` elements.
- PostCSS is wired through `postcss.config.mjs` using `@tailwindcss/postcss`.

### ESLint

- Uses the new **flat config** format (`eslint.config.mjs`).
- Extends:
  - `eslint-config-next/core-web-vitals`
  - `eslint-config-next/typescript`
- Explicitly ignores `.next/`, `out/`, `build/`, `dist/`, and `next-env.d.ts`.

## Build, development, and lint commands

Run these from the repository root with `bun`:

```bash
# Install dependencies
bun install

# Start the development server on http://localhost:3000
bun run dev

# Production build
bun run build

# Start the production server (requires a build first)
bun run start

# Run ESLint
bun run lint

# Run tests
bun run test --run
```

`package.json` scripts are:

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint",
  "test": "vitest"
}
```

## Code organization

- **Routes:** every file under `app/` maps to a route (Next.js App Router convention).
- **Components:** shared UI primitives live in `components/ui/`, layout shell components in `components/layout/`, and domain/chart components in `components/`. Shared logic, contexts, types, and helpers live in `lib/`.
- **Static assets:** place images, fonts, and other static files in `public/`; they are served at the root path.
- **Path alias:** prefer importing internal modules with `@/...` (configured in `tsconfig.json`).

## Testing

The project uses **Vitest** with `@testing-library/react`, `@testing-library/jest-dom`, and `jsdom` for unit and component tests. The `vitest.config.ts` enables the React plugin, jsdom environment, globals, and the `@/` path alias. Run tests with `bun run test --run`.

## Environment and security considerations

- Environment variables are not currently used. If you add them:
  - Prefix client-side variables with `NEXT_PUBLIC_`.
  - Store secrets in `.env.local` (never commit it — `.env*` is gitignored).
  - Avoid hardcoding API keys, database URLs, or credentials in source files.
- The repository is private, but treat it as if it may be published; do not commit secrets or large binaries.
- The `docs/proposal.pdf` and `docs/logo.jpeg` files appear to be project planning assets; they are not processed by the build.

## Development conventions

- Use TypeScript for all new files (`.ts` / `.tsx`).
- Use the Tailwind v4 CSS-first configuration style; do not create a `tailwind.config.ts` unless you have a reason to override the new convention.
- Keep ESLint passing with `bun run lint`.
- Use the existing Geist font variables for typography (`font-sans`, `font-mono`).
- The project supports dark mode via `prefers-color-scheme`; maintain `dark:` variants when adding UI.
- **RTL / Arabic:** the dashboard is primarily Arabic. Prefer RTL layouts and Arabic labels for UI copy. Use logical CSS properties (e.g., `me-2`, `ps-4`) where possible.
- **Backend integration:** all data operations must go through the Laravel RESTful API. Do not build server-side storage directly in this repo.
- **Dashboard patterns:** use data tables, filters, status badges, request workflows, and printable reports as the primary UI patterns.
- Keep role-based access control (RBAC) in mind when adding routes or actions; permissions are enforced by the backend but should also guide UI visibility.

## Deployment

- The default target is Vercel. Connect the repository to Vercel and use the default Next.js build settings.
- Alternatively, build with `bun run build` and serve with `bun run start` on any host that supports Next.js.
- No CI/CD configuration files (GitHub Actions, etc.) are present yet.

## Quick checklist for agents

Before making changes, confirm:

1. You are reading the correct Next.js 16 docs in `node_modules/next/dist/docs/`.
2. You ran `bun install` if `node_modules` is missing or outdated.
3. You ran `bun run lint` after changes.
4. You ran `bun run test --run` after changes.
5. You ran `bun run build` before claiming a feature is complete.
6. You did not commit `.env` files, `.next/`, `dist/`, or `node_modules/`.
