# React Vite Boilerplate

A production-ready React + Vite scaffold with auth, i18n, theming, a typed
HTTP client, and a ~100-component shadcn/ui library — extracted from a real
business app and de-branded for reuse.

For the full architectural overview, advantages/disadvantages, and diagrams,
see [`BOILERPLATE.md`](./BOILERPLATE.md).

## Quickstart

```bash
pnpm install
cp .env.example .env       # edit VITE_API_BASE_URL etc.
pnpm dev                   # http://localhost:5173
```

## Scripts

| Command              | Purpose                                            |
| -------------------- | -------------------------------------------------- |
| `pnpm dev`           | Vite dev server with HMR + router devtools         |
| `pnpm build`         | Type-check (`tsc -b`) then production Vite build   |
| `pnpm preview`       | Preview the production build locally               |
| `pnpm lint`          | ESLint flat config (strict)                        |
| `pnpm lint:fix`      | ESLint with autofix                                |
| `pnpm type-check`    | TypeScript-only check (no emit)                    |
| `pnpm format`        | Prettier write across the repo                     |
| `pnpm format:check`  | Prettier check                                     |
| `pnpm check-all`     | type-check + lint + format:check                   |
| `pnpm knip`          | Unused exports / dependencies report               |
| `pnpm exec i18next 'src/**/*.{ts,tsx}'` | Regenerate translation JSONs   |

## Stack

- **React 19** + **Vite 7** + **SWC**
- **TanStack Router** (file-based routing, codegen)
- **TanStack Query** + **Axios** (token refresh queue baked in)
- **Zustand** (with `persist` middleware) for client state
- **react-hook-form** + **Zod** for forms
- **Tailwind v4** + **shadcn/ui** (new-york, slate) — ~100 reusable
  components in `src/shared-components/`
- **i18next** + `en` / `fr` / `ar` + RTL via DirectionProvider
- **Sonner** toasts, **Recharts**, **TanStack Table**, **Tiptap** rich text

## Project layout

See `BOILERPLATE.md` for the annotated tree. Top-level: `src/app/`,
`src/api/`, `src/features/`, `src/shared-components/`, `src/shared-hooks/`,
`src/store/`, `src/i18n/`, `src/config/`, `src/styles/`.

## Backend contract

The included HTTP client (`src/config/api/httpClient.ts`) assumes responses
shaped as `{ success, data, message? }` and a `/auth/refresh` endpoint that
returns `{ accessToken, refreshToken }`. See `BOILERPLATE.md` → "Auth Flow"
for the exact contract.

## Customizing

1. Replace the placeholder logos in `public/images/logo*.svg` and update
   `index.html` favicon.
2. Adjust the sidebar starter navigation in
   `src/shared-components/layout/constants/sidebar-data.ts`.
3. Add your first feature under `src/features/<name>/` following the
   `auth/` example: `*-page.tsx` + `hooks/` + components.
4. Add API modules under `src/api/<resource>.api.ts` and export from
   `src/api/index.ts`.
5. Update `src/types/user/user.types.ts` to match your backend `User`
   shape.

## Exploration mode

This boilerplate ships with the `/` home page acting as an explorer that
links to every auth, error, and authenticated page so you can click
through and preview each one. To make those pages reachable from a single
session, the route guards in the following files are **commented out**
and tagged with the marker `EXPLORATION MODE`:

- `src/app/routes/_authenticated/route.tsx` — redirect-to-`/sign-in` when not authenticated
- `src/app/routes/(auth)/sign-in.tsx` — redirect-to-`/` when authenticated
- `src/app/routes/(auth)/sign-up.tsx`
- `src/app/routes/(auth)/forgot-password.tsx`
- `src/app/routes/(auth)/otp.tsx`

### Restoring production behavior

List every affected line:

```bash
grep -rn "EXPLORATION MODE" src/app/routes
```

For each match, remove the `// EXPLORATION MODE: ` prefix from the marked
lines. For the `import { createFileRoute /*, redirect */ } from
'@tanstack/react-router'` lines, just delete the `/* */` wrapper so
`redirect` is imported again. After the cleanup, the same grep should
print nothing.

Finally, replace `src/app/routes/_authenticated/index.tsx` (the explorer
page) with your real dashboard before shipping to production.
