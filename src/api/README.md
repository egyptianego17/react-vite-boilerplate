# `src/api/`

One module per backend resource. Each `*.api.ts` exports a flat set of
typed async functions plus a grouped object (e.g. `authApi`). Features
import either form — flat fns are convenient for tree-shaking, the grouped
object is convenient for mocking.

## Convention

See `_template.api.ts` for the skeleton. Each module:

1. Imports `httpClient` from `@/config/api/httpClient`.
2. Imports request/response types from `@/types` or local validation
   schemas.
3. Exports one async fn per endpoint, plus a grouped `xxxApi` object.
4. Re-exports from `src/api/index.ts`.

Query keys live in `src/api/utils/queryKeys.ts` — extend it per resource so
mutations can `invalidateQueries` with the right key.

## Response contract

`httpClient` assumes the backend wraps responses as
`{ success: true, data: T, message?: string }` and unwraps `data`
automatically. Errors flow through the interceptor as `FormattedApiError`
(see `src/types/api.ts`) so you can read `error.response.data.errors[]` in
form-error handlers.
