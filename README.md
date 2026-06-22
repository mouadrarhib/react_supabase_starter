# React + Supabase Starter

A scaffold for new projects: React 18 + Vite + TypeScript, Supabase (auth + DB),
React Router, React Query, Zustand, and Tailwind — already wired together with
a sidebar/topbar app shell, protected routes, and an auth flow. No business
logic included; it's structure only.

## Stack

- **Vite + React 18 + TypeScript**
- **Supabase** — auth, Postgres, storage (`@supabase/supabase-js`)
- **React Router v6** — routing, with a `ProtectedRoute` guard
- **TanStack Query** — server-state cache
- **Zustand** — local/UI state (with `persist` for things like sidebar state)
- **Tailwind CSS** — styling, via CSS-variable design tokens

## Getting started

1. Install dependencies:
   ```
   npm install
   ```
2. Create a Supabase project at https://app.supabase.com.
3. Copy the env template and fill in your project's credentials:
   ```
   cp .env.example .env.local
   ```
   - `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` — Settings → API in your Supabase project
   - `VITE_APP_NAME` — your app's display name (shown in the sidebar/auth logo wordmark and used as `APP_NAME` in code)
   - `VITE_STRIPE_PUBLISHABLE_KEY` — optional, only needed if you add billing
4. Run the dev server:
   ```
   npm run dev
   ```

`.env.local` is gitignored — never commit real credentials. `.env.example` is the template that should stay in version control.

## What to change to make this your project

This repo intentionally ships with no product features — only the scaffolding.
To turn it into your app:

| Step | Where |
|---|---|
| Set your app name | `VITE_APP_NAME` in `.env.local` |
| Replace the placeholder logo | `src/components/ui/Logo.tsx` |
| Pick your color theme | CSS variables in `src/styles/globals.css` (`:root` and `.light`), matched by `src/tailwind.config.ts` |
| Define your database schema | In the Supabase dashboard (SQL editor or migrations) |
| Generate types from that schema | `npx supabase gen types typescript --project-id <your-project-id> > src/types/database.ts` |
| Add your pages | `src/pages/`, then register the route in `src/routes/index.tsx` and the path in `src/routes/paths.ts` |
| Add nav links for new pages | `NAV_ITEMS` in `src/components/layout/Sidebar.tsx` |
| Add React Query cache keys per feature | `QUERY_KEYS` in `src/lib/constants.ts` |
| Add feature-specific Zustand stores (if needed) | `src/store/`, re-export from `src/store/index.ts` |

Auth (sign in/up, session sync, route protection) and the app shell (sidebar,
topbar, layouts) already work end-to-end against your Supabase project — you
shouldn't need to touch those unless you're changing the auth UX itself.

## Project structure

```
src/
  components/
    layout/       AppLayout, AuthLayout, Sidebar, Topbar — the app shell
    ui/            Generic primitives: Button, Input, Card, Badge, Spinner, Logo
  hooks/shared/    useAuth, useDebounce, useLocalStorage, useMediaQuery
  lib/
    supabase/      Single Supabase client instance
    utils/         cn (classnames), date, format helpers
    constants.ts   APP_NAME, APP_URL, QUERY_KEYS
  pages/           Route-level components (kept thin — no business logic)
  routes/          Router config, PATHS constant, ProtectedRoute guard
  store/           Zustand stores (authStore, uiStore)
  styles/          globals.css — design tokens (colors, fonts, radii)
  types/           database.ts (Supabase-generated), shared app types
```

Conventions baked into the scaffold:

- **Never hardcode route strings** — use `PATHS` from `src/routes/paths.ts`.
- **Never hardcode React Query keys** — use `QUERY_KEYS` from `src/lib/constants.ts`.
- **Pages stay thin** — load data via hooks, render via components, no logic inline.
- **Theming is CSS-variable driven** — change colors/fonts in `globals.css`, not by editing Tailwind classes across components.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — typecheck + production build
- `npm run preview` — preview the production build locally
- `npm run lint` — ESLint
- `npm run format` — Prettier
- `npm run typecheck` — TypeScript only, no emit
