# `src/features/`

One folder per feature. Each owns its pages, components, hooks, and any
feature-local utilities — but **not** API modules or Zod schemas, which live
under `src/api/` and `src/validation-schemas/` respectively so they can be
shared across features.

## Convention

```
features/<name>/
├── <name>-page.tsx          # route entry, layout orchestration
├── <name>-list.tsx          # table / list view (if applicable)
├── components/              # feature-local React components
├── hooks/                   # feature-local React Query hooks + helpers
│   ├── useCreate<Name>.ts
│   ├── useUpdate<Name>.ts
│   └── index.ts
└── index.ts                 # public exports
```

See `features/auth/` for a worked example covering forms, multi-step flows,
hooks, sub-routes, and validation schema integration.

## Routing

Routes live in `src/app/routes/`. Inside `_authenticated/`, create one file
per route (e.g. `_authenticated/<name>/index.tsx`) whose `component` imports
your `<Name>Page` from `features/<name>`. TanStack Router's plugin
regenerates `src/routeTree.gen.ts` automatically on `pnpm dev` / `pnpm build`.

## Permissions

Wire role checks via `useMembershipPermissions()` from `@/shared-hooks`, or
add a typed permission flag to `src/shared-components/layout/hooks/use-nav-permissions.ts`.
