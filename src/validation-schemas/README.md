# `src/validation-schemas/`

Zod schemas live here, grouped by feature. Each subfolder exports both the
schema and the inferred TypeScript type so both are imported from a single
place.

```
validation-schemas/
└── <feature>/
    ├── <thing>.schema.ts
    └── index.ts
```

## Convention

```ts
// validation-schemas/<feature>/<thing>.schema.ts
import { z } from 'zod'

export const thingSchema = z.object({
  name: z.string().min(1, 'Name is required'),
})

export type ThingRequest = z.infer<typeof thingSchema>
```

Use in forms via `@hookform/resolvers/zod`:

```ts
const form = useForm<ThingRequest>({ resolver: zodResolver(thingSchema) })
```

Use in API modules to type request bodies, so the schema is the single
source of truth for both client validation and request shape.

See `validation-schemas/auth/` for worked examples (login, register,
password, two-factor, verify-email).
