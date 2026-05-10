# React Vite Boilerplate Project Folder Structure Guide

## 📁 Complete Directory Structure (Simplified)

```
react-vite-boilerplate/
├── docs/                           # Project documentation
│   ├── ARCHITECTURE.md            # Architecture documentation
│   ├── BEST_PRACTICES.md          # Development best practices
│   ├── FOLDER_STRUCTURE.md        # This file
│   └── MIGRATION_GUIDE.md         # Migration guide for restructure
├── public/                         # Static assets
│   ├── icons/                     # App icons and favicons
│   ├── images/                    # Static images
│   └── manifest.json              # PWA manifest
├── src/                           # Source code
│   ├── api/                       # API layer 
│   │   ├── client.ts              # HTTP client re-export
│   │   ├── auth.api.ts            # All auth endpoints
│   │   ├── users.api.ts           # All user endpoints
│   │   ├── index.ts               # Consolidated exports
│   │   └── utils/
│   │       └── queryKeys.ts       # TanStack Query keys
│   ├── app/                       # App-level configuration
│   │   ├── layouts/               # Layout components
│   │   │   ├── AppLayout.tsx      # Main app layout
│   │   │   ├── AuthLayout.tsx     # Authentication layout
│   │   │   └── index.ts           # Layout exports
│   │   ├── providers/             # Context providers
│   │   │   ├── ThemeProvider.tsx  # Theme management
│   │   │   ├── QueryProvider.tsx  # React Query setup
│   │   │   ├── ErrorBoundary.tsx  # Global error boundary
│   │   │   └── index.ts           # Provider exports
│   │   ├── routes/                # Route definitions (TanStack Router)
│   │   │   ├── _authenticated/    # Protected routes
│   │   │   ├── (auth)/            # Auth routes group
│   │   │   ├── (errors)/          # Error routes group
│   │   │   └── __root.tsx         # Root route
│   │   └── index.ts               # App exports
│   ├── assets/                    # Static assets
│   │   ├── brand-icons/           # Brand-specific icons
│   │   │   ├── google.tsx         # Google icon component
│   │   │   └── index.ts           # Icon exports
│   │   ├── custom/                # Custom assets
│   │   │   ├── logo.tsx           # Logo component
│   │   │   └── illustrations/     # Custom illustrations
│   │   └── index.ts               # Asset exports
│   ├── components/                # Shared components
│   │   ├── ui/                    # Base UI components (shadcn/ui)
│   │   │   ├── button.tsx         # Button component
│   │   │   ├── input.tsx          # Input component
│   │   │   ├── form.tsx           # Form components
│   │   │   └── index.ts           # UI component exports
│   │   ├── layout/                # Layout-specific components
│   │   │   ├── header.tsx         # App header
│   │   │   ├── sidebar.tsx        # App sidebar
│   │   │   └── navigation.tsx     # Navigation components
│   │   ├── data-table/            # Data table components
│   │   │   ├── data-table.tsx     # Main table component
│   │   │   ├── columns.tsx        # Column definitions
│   │   │   └── pagination.tsx     # Pagination component
│   │   ├── password-input.tsx     # Password input component
│   │   ├── turnstile-field.tsx    # Turnstile captcha component
│   │   └── index.ts               # Component exports
│   ├── config/                    # Configuration files
│   │   ├── api/                   # API configuration
│   │   │   └── httpClient.ts      # HTTP client with interceptors
│   │   ├── constants.ts           # All app constants (merged)
│   │   ├── env.ts                 # Environment validation
│   │   ├── permissions.ts         # Permission configuration
│   │   └── routes.ts              # Route configuration
│   ├── features/                  # Feature modules
│   │   ├── auth/                  # Authentication feature
│   │   │   ├── components/        # Auth-specific components
│   │   │   ├── hooks/             # Auth-specific hooks
│   │   │   ├── utils/             # Auth utilities
│   │   │   ├── sign-in/           # Sign-in sub-feature
│   │   │   │   ├── index.tsx      # Sign-in page
│   │   │   │   └── components/    # Sign-in components
│   │   │   ├── sign-up/           # Sign-up sub-feature
│   │   │   ├── forgot-password/   # Password reset
│   │   │   ├── otp/               # OTP verification
│   │   │   └── index.ts           # Auth feature exports
│   │   ├── dashboard/             # Dashboard feature
│   │   │   ├── components/        # Dashboard components
│   │   │   ├── hooks/             # Dashboard hooks
│   │   │   └── index.tsx          # Dashboard page
│   │   ├── users/                 # User management feature
│   │   │   ├── components/        # User components
│   │   │   ├── hooks/             # User hooks
│   │   │   └── index.tsx          # Users page
│   │   ├── tasks/                 # Task management feature
│   │   ├── settings/              # Settings feature
│   │   ├── chats/                 # Chat feature
│   │   └── apps/                  # Apps feature
│   ├── hooks/                     # Shared custom hooks
│   │   ├── useAuth.ts             # Authentication hook
│   │   ├── useDebounce.ts         # Debounce hook
│   │   ├── useLocalStorage.ts     # Local storage hook
│   │   ├── use-mobile.tsx         # Mobile detection hook
│   │   ├── use-turnstile.ts       # Turnstile management hook
│   │   └── index.ts               # Hook exports
│   ├── store/                     # Global state management
│   │   ├── slices/                # Zustand store slices
│   │   │   ├── authStore.ts       # Auth state
│   │   │   ├── uiStore.ts         # UI state
│   │   │   └── userStore.ts       # User state
│   │   ├── providers/             # Store providers
│   │   ├── middleware/            # Store middleware
│   │   └── index.ts               # Store exports
│   ├── styles/                    # Global styles
│   │   └── globals.css            # Global CSS
│   ├── types/                     # Type definitions 
│   │   ├── auth.ts                # All auth types
│   │   ├── user.ts                # All user types
│   │   ├── api.ts                 # Common API types
│   │   └── index.ts               # Type exports
│   ├── utils/                     # Utility functions
│   │   ├── formatters/            # Data formatters
│   │   │   ├── date.ts            # Date formatting
│   │   │   ├── currency.ts        # Currency formatting
│   │   │   └── number.ts          # Number formatting
│   │   ├── helpers/               # Helper functions
│   │   │   ├── validation.ts      # Validation helpers
│   │   │   ├── storage.ts         # Storage helpers
│   │   │   └── api.ts             # API helpers
│   │   ├── cn.ts                  # Class name utility
│   │   └── index.ts               # Utility exports
│   ├── main.tsx                   # App entry point
│   └── vite-env.d.ts              # Vite type definitions
├── tests/                         # Test files
│   ├── __mocks__/                 # Test mocks
│   ├── fixtures/                  # Test fixtures
│   ├── utils/                     # Test utilities
│   └── setup.ts                   # Test setup
├── .env.example                   # Environment variables example
├── .env.local                     # Local environment variables
├── .gitignore                     # Git ignore rules
├── .eslintrc.js                   # ESLint configuration
├── .prettierrc                    # Prettier configuration
├── index.html                     # HTML template
├── package.json                   # Dependencies and scripts
├── README.md                      # Project README
├── tailwind.config.js             # Tailwind CSS configuration
├── tsconfig.json                  # TypeScript configuration
└── vite.config.ts                 # Vite configuration
```

### ⚠️ Removed/Deprecated Directories

The following directories have been **removed** or **consolidated**:
- ❌ `/src/data/` - Types moved to `/src/types/`, constants to `/src/config/constants.ts`
- ❌ `/src/api/endpoints/` - Consolidated into `/src/api/*.api.ts` files
- ❌ `/src/api/queries/` - Query hooks moved to feature hooks
- ❌ `/src/config/fonts.ts` - Merged into `/src/config/constants.ts`

## 📋 Folder Organization Principles

### 1. Feature-Based Organization
- Each major feature gets its own directory under `src/features/`
- Features are self-contained and follow consistent internal structure
- Features export their public API through `index.ts` files

### 2. Layered Architecture
- **Presentation Layer**: Components, pages, layouts
- **Business Logic Layer**: Hooks, services, stores
- **Data Access Layer**: API, types, constants

### 3. Shared vs Feature-Specific
- **Shared**: Reusable across multiple features (`src/components/`, `src/hooks/`)
- **Feature-Specific**: Used only within a feature (`src/features/*/components/`)

### 4. Barrel Exports
- Each directory has an `index.ts` file that exports its public interface
- Enables clean imports: `import { Button } from '@/components'`
- Prevents deep imports: `import { Button } from '@/components/ui/button'`

## 🎯 Directory Purposes

### `/src/api/` (SIMPLIFIED ✅)
**Purpose**: Centralized API layer - single source of truth for all API calls
**Contains**: Consolidated API files organized by domain
**Usage**: All API calls go through this layer

```typescript
// New Simplified Structure
api/
├── client.ts                   # HTTP client re-export
├── auth.api.ts                 # All auth endpoints (login, register, 2FA, profile, etc.)
├── users.api.ts                # All user endpoints (CRUD, invitations, etc.)
├── index.ts                    # Consolidated exports
└── utils/
    └── queryKeys.ts            # TanStack Query cache keys

// Usage Examples
import { login, register, authApi } from '@/api'
import { getUsers, createUser, usersApi } from '@/api'
import type { AuthUser, LoginCredentials } from '@/types'  // Types now in /types
```

**Key Changes:**
- ✅ Flat structure instead of nested `endpoints/` folders
- ✅ One file per domain (`auth.api.ts`, `users.api.ts`)
- ✅ Grouped exports (e.g., `authApi`, `usersApi`) for convenience
- ✅ Types moved to `/src/types/` directory
- ❌ Removed duplicate `queries/` folder - hooks moved to features

### `/src/app/`
**Purpose**: App-level configuration and setup
**Contains**: Providers, layouts, routes, app-wide configuration
**Usage**: Root-level app concerns

```typescript
// Structure
app/
├── layouts/
│   ├── AppLayout.tsx           # Main authenticated layout
│   ├── AuthLayout.tsx          # Authentication layout
│   └── index.ts                # Layout exports
├── providers/
│   ├── ThemeProvider.tsx       # Theme context
│   ├── QueryProvider.tsx       # React Query setup
│   └── index.ts                # Provider exports
├── routes/
│   ├── _authenticated/         # Protected routes
│   ├── (auth)/                 # Auth routes group
│   └── __root.tsx              # Root route component
└── index.ts                    # App exports
```

### `/src/components/`
**Purpose**: Shared, reusable components
**Contains**: UI components, layout components, shared business components
**Usage**: Components used across multiple features

```typescript
// Structure
components/
├── ui/                         # Base UI components (shadcn/ui)
│   ├── button.tsx
│   ├── input.tsx
│   ├── form.tsx
│   └── index.ts
├── layout/                     # Layout-specific components
│   ├── header.tsx
│   ├── sidebar.tsx
│   └── index.ts
├── turnstile-field.tsx         # Business-specific shared component
├── password-input.tsx          # Enhanced input component
└── index.ts                    # All component exports
```

### `/src/features/`
**Purpose**: Feature modules with consistent internal structure
**Contains**: Feature-specific components, hooks, services, pages
**Usage**: Domain-specific functionality

```typescript
// Feature structure template
features/[feature-name]/
├── components/                 # Feature-specific components
│   ├── dialogs/               # Dialog components
│   │   ├── create-[feature]-dialog.tsx
│   │   ├── edit-[feature]-dialog.tsx
│   │   └── index.ts
│   ├── [feature]-list/        # List/table components
│   │   ├── [feature]-table.tsx
│   │   ├── [feature]-table-columns.tsx
│   │   └── index.ts
│   ├── shared/                # Feature-specific shared components
│   │   ├── [feature]-badge.tsx
│   │   └── index.ts
│   └── index.ts
├── hooks/                      # Feature-specific hooks (queries/mutations)
│   ├── use-[feature].ts       # Single item query
│   ├── use-[features].ts      # List query
│   ├── use-create-[feature].ts
│   ├── use-update-[feature].ts
│   ├── use-delete-[feature].ts
│   └── index.ts
├── stores/                     # Feature-specific Zustand stores (if needed)
│   └── [feature]-view-store.ts
├── utils/                      # Feature utilities (if needed)
│   ├── validation.ts
│   ├── helpers.ts
│   └── index.ts
├── [sub-feature]/              # Sub-feature (if needed)
│   ├── index.tsx               # Sub-feature page
│   └── components/             # Sub-feature components
├── [feature]-page.tsx          # Main feature page component
└── index.ts                    # Feature public exports

// IMPORTANT: Features should NOT have their own:
// - api/         → Use @/api/[feature].api.ts directly
// - types/       → Use @/types/[feature] directly
// - constants/   → Constants should be in @/types/[feature] or @/config/constants.ts
```

### `/src/hooks/`
**Purpose**: Shared custom hooks
**Contains**: Reusable hooks that aren't feature-specific
**Usage**: Cross-cutting concerns, utilities

```typescript
// Examples
hooks/
├── useAuth.ts                  # Authentication state
├── useDebounce.ts              # Debouncing utility
├── useLocalStorage.ts          # Local storage management
├── use-mobile.tsx              # Mobile detection
├── use-dialog-state.tsx        # Dialog state management
└── index.ts                    # Hook exports
```

### `/src/store/`
**Purpose**: Global state management
**Contains**: Zustand stores, state slices, store utilities
**Usage**: Application-wide state

```typescript
// Structure
store/
├── slices/                     # Individual store slices
│   ├── authStore.ts            # Authentication state
│   ├── uiStore.ts              # UI state (theme, sidebar, etc.)
│   └── userStore.ts            # User management state
├── middleware/                 # Store middleware
│   ├── persistence.ts          # State persistence
│   └── devtools.ts             # Development tools
├── providers/                  # Store providers
│   └── StoreProvider.tsx       # Store context provider
└── index.ts                    # Store exports
```

### `/src/utils/`
**Purpose**: Pure utility functions
**Contains**: Formatters, helpers, constants
**Usage**: Stateless, reusable functions

```typescript
// Structure
utils/
├── formatters/                 # Data formatting functions
│   ├── date.ts                 # Date formatting
│   ├── currency.ts             # Currency formatting
│   └── number.ts               # Number formatting
├── helpers/                    # Helper functions
│   ├── validation.ts           # Validation utilities
│   ├── storage.ts              # Storage helpers
│   └── api.ts                  # API helpers
├── cn.ts                       # Class name utility (clsx)
├── constants.ts                # Utility constants
└── index.ts                    # Utility exports
```

## 📝 File Naming Conventions

### Components
- **PascalCase**: `UserProfileForm.tsx`
- **kebab-case for files**: `user-profile-form.tsx`
- **Compound components**: `Dialog.tsx`, `DialogContent.tsx`

### Hooks
- **camelCase starting with 'use'**: `useUserProfile.ts`
- **Feature prefix for feature hooks**: `useAuthLogin.ts`

### API Files
- **camelCase with suffix**: `userApi.ts`, `authTypes.ts`
- **Domain prefix**: `userApi.ts`, `taskApi.ts`

### Utilities
- **camelCase**: `formatDate.ts`, `validateEmail.ts`
- **Category prefix**: `apiHelpers.ts`, `storageUtils.ts`

### Constants
- **camelCase for file**: `authConstants.ts`
- **SCREAMING_SNAKE_CASE for values**: `AUTH_ROUTES`, `API_ENDPOINTS`

## 🔄 Import/Export Patterns

### Barrel Exports (index.ts files)
```typescript
// ✅ Good: Barrel export pattern
// src/components/index.ts
export { Button } from './ui/button'
export { Input } from './ui/input'
export { TurnstileField } from './turnstile-field'
export { PasswordInput } from './password-input'

// src/features/auth/index.ts
export { SignIn } from './sign-in'
export { SignUp } from './sign-up'
export { useLogin, useAuth } from './hooks'
export type { AuthUser, LoginCredentials } from './services/authTypes'
```

### Import Patterns
```typescript
// ✅ Good: Clean imports using barrel exports
import { Button, Input, TurnstileField } from '@/components'
import { useAuth, useLogin } from '@/features/auth'
import { formatDate, validateEmail } from '@/utils'

// ✅ Good: Feature-specific imports
import { UserForm } from '@/features/users/components'
import { useUsers } from '@/features/users/hooks'

// ❌ Avoid: Deep imports
import { Button } from '@/components/ui/button'
import { useLogin } from '@/features/auth/hooks/useLogin'
```

### Path Aliases
```typescript
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@/components": ["./src/components"],
      "@/features": ["./src/features"],
      "@/hooks": ["./src/hooks"],
      "@/utils": ["./src/utils"],
      "@/store": ["./src/store"],
      "@/api": ["./src/api"]
    }
  }
}
```

## 🔒 Access Patterns

### Public vs Private
```typescript
// ✅ Public API (exported from index.ts)
export { UserForm } from './components/UserForm'
export { useUser } from './hooks/useUser'

// ✅ Private implementation (not exported)
// Internal helper components, utilities, types
const UserFormField = ({ ... }) => { ... }  // Not exported
```

### Cross-Feature Dependencies
```typescript
// ✅ Good: Features depend on shared utilities
import { formatDate } from '@/utils'
import { Button } from '@/components'

// ✅ Good: Features use other features' public API
import { useAuth } from '@/features/auth'

// ❌ Avoid: Direct access to feature internals
import { LoginForm } from '@/features/auth/components/LoginForm'  // Should use public API
```

## 📋 Maintenance Guidelines

### Adding New Features
1. Create feature directory: `src/features/[feature-name]/`
2. Set up standard structure: `components/`, `hooks/`, `services/`, `utils/`
3. Create feature index page: `index.tsx`
4. Create public API exports: `index.ts`
5. Add route configuration
6. Update main navigation if needed

### Adding New Components
1. Determine if shared or feature-specific
2. Create component file with proper naming
3. Add to appropriate `index.ts` file
4. Create tests in `__tests__/` directory
5. Update Storybook if applicable

### Refactoring Guidelines
1. **Moving components**: Update all imports and exports
2. **Renaming features**: Update routes, imports, and documentation
3. **Splitting features**: Maintain public API compatibility
4. **Merging features**: Consolidate exports carefully

---

This folder structure promotes:
- **Scalability**: Easy to add new features and components
- **Maintainability**: Clear separation of concerns
- **Developer Experience**: Predictable structure and clean imports
- **Code Sharing**: Reusable components and utilities
- **Testing**: Co-located tests and clear boundaries