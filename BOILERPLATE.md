# Boilerplate Architecture

A React 19 + Vite SPA scaffold with auth, i18n + RTL, shadcn/ui, TanStack
Router/Query, Zustand, and a typed Axios client with a built-in token refresh
queue — derived from a production business app and de-branded for reuse.

## Stack

- React 19, TypeScript 5.9 (strict), Vite 7 (SWC)
- TanStack Router (file-based, codegen), TanStack Query, Zustand + persist
- shadcn/ui (new-york) + Tailwind v4 + OKLCH tokens + dark mode
- react-hook-form + Zod, i18next (en/fr/ar) + RTL, Sonner, Recharts, Tiptap
- Tooling: ESLint flat, Prettier, Husky + lint-staged, Knip, Commitizen

## Architecture

```
                  ┌───────────────────────────────────────────────┐
                  │                  main.tsx                     │
                  │      QueryClientProvider (retry + 401 sink)   │
                  └─┬─────────────────────────────────────────────┘
                    │
         ThemeProvider → FontProvider → DirectionProvider → I18nProvider
                    │
              RouterProvider  (TanStack Router · codegen routeTree)
                    │
   ┌──────────────────────────────┐    ┌─────────────────────────────┐
   │       AuthLayout             │    │     AuthenticatedLayout     │
   │  (auth) routes group         │    │  _authenticated/* + guard   │
   │  sign-in / sign-up / OTP …   │    │  AppSidebar + page Outlet   │
   └──────────────────────────────┘    └─────────────────────────────┘
```

## Folder Structure

```
src/
├── app/             providers/, layouts/, routes/ (file-based)
├── api/             *.api.ts modules + utils/queryKeys.ts + index.ts
├── config/          env.ts, constants.ts, api/httpClient.ts (axios)
├── store/           Zustand slices — authStore.ts, uiStore.ts
├── features/        one folder per feature (auth/ is the worked example)
├── shared-components/  ~100 reusable pieces: ui/, data-table/, layout/,
│                       rich-text-editor/, image-upload/, errors/, dialogs
├── shared-hooks/    useAuth, useDebounce, useTableUrlState, role perms…
├── validation-schemas/ Zod schemas per feature (auth/ is wired)
├── types/           api.ts, auth/, user/
├── i18n/            i18next init  ·  public/locales/{en,fr,ar}/
├── utils/           helpers/, formatters/, file.ts, image.ts
└── styles/          Tailwind v4 + design tokens (CSS variables)
```

## Data Flow

```
Component  ─►  feature hook (React Query)
                    │
                    ▼
              src/api/*.api.ts  (typed fn)
                    │
                    ▼
        httpClient (Axios)  ──► Bearer + x-lang headers
                    │              ▲
                    ▼              │ on 401 → /auth/refresh queue, retry
                  Backend ─────────┘
                    │
                    ▼  unwrap { success, data, … } → return data
              React Query cache  ◄─ onError sink in main.tsx
```

## Auth Flow

```
sign-in  ──► POST /auth/login  ──► tokens + user
                                  ▼
                            useAuthStore (persist → localStorage)
                                  │
                  any 401 ───────►│ httpClient interceptor
                                  ▼
                    POST /auth/refresh  ──► new accessToken
                                  │
                    queued reqs retried ◄─┘
                    refresh fails  ──► reset() + redirect /sign-in
```

## Advantages

- Batteries-included: routing, query cache, auth, i18n, theming, RTL,
  forms, tables, charts, rich text — all pre-wired.
- Typed end-to-end: strict TS, generated route tree, Zod schemas, typed
  API hooks.
- Sophisticated auth out-of-box: refresh queue handles concurrent 401s,
  Google OAuth, 2FA/OTP, password reset, email verification.
- Opinionated DX: ESLint flat config, Prettier with import-sort + Tailwind
  plugins, Husky + lint-staged, Knip dead-code report.
- Tailwind v4 + OKLCH tokens give clean dark mode with no theme hacks.

## Disadvantages

- Locks you into TanStack Router/Query, Zustand, Axios, Tailwind v4 — hard
  to swap later.
- HTTP client assumes a specific backend contract: responses shaped as
  `{ success, data, message? }` and `/auth/refresh` endpoint.
- Bundle is large by default (~580 kB main chunk pre-split) — shaped for
  rich dashboards, not landing pages.
- Full i18n + RTL machinery is overkill for English-only apps.
- File-based routing has a small learning curve if the team is used to
  React Router config.

## Best For

- Internal business dashboards / B2B SaaS admin panels.
- Multi-tenant apps with role-based access (MembershipRole hierarchy ships).
- Multi-language apps including RTL languages (Arabic, Hebrew).
- Teams that want a strong DX pipeline on day one.

## Not Ideal For

- Marketing or static-content sites (use Next.js / Astro).
- Apps that need SSR / streaming HTML out of the box.
- Tiny CRUDs where 90% of the included surface is dead weight.
