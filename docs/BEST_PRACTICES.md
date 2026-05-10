# React Vite Boilerplate Development Best Practices

## 🎯 Quick Reference

### ✅ Do's
- Use TypeScript for all new code
- Follow the feature module pattern
- Implement proper error boundaries
- Use semantic HTML and ARIA attributes
- Write meaningful commit messages
- Test components in isolation
- Use environment variables for configuration
- Implement loading and error states
- Follow mobile-first responsive design
- Use const assertions for better type inference
- Keep code self-documenting, minimize comments

### ❌ Don'ts
- Don't use `any` type unless absolutely necessary
- Don't mutate props directly
- Don't forget to handle loading and error states
- Don't hardcode URLs or sensitive data
- Don't use inline styles (prefer Tailwind classes)
- Don't create deeply nested component hierarchies
- Don't forget to cleanup subscriptions and timers
- Don't bypass TypeScript checks with `@ts-ignore`
- Don't use default exports for components
- Don't put business logic in UI components

---

## 🧩 Component Development

### Component Creation Checklist
```typescript
// ✅ Good Component Structure
import { forwardRef, useCallback, useEffect } from 'react'
import { cn } from '@/utils'

interface ComponentProps {
  // Required props first
  data: Data[]
  onAction: (id: string) => void

  // Optional props
  className?: string
  isLoading?: boolean

  // Event handlers
  onClick?: () => void
  onError?: (error: Error) => void
}

export const Component = forwardRef<HTMLDivElement, ComponentProps>(
  ({ data, onAction, className, isLoading = false, onClick, onError }, ref) => {
    const [state, setState] = useState()
    const mutation = useMutation()

    const isEmpty = data.length === 0

    const handleClick = useCallback(() => {
      onClick?.()
    }, [onClick])

    useEffect(() => {
      return () => {
        // cleanup if needed
      }
    }, [])

    if (isLoading) {
      return <Skeleton />
    }

    if (isEmpty) {
      return <EmptyState />
    }

    return (
      <div ref={ref} className={cn('default-styles', className)}>
        {/* Content */}
      </div>
    )
  }
)
```

### Import Organization

**DO NOT use section comments** in imports. Organize imports by blank lines only.

```typescript
// ✅ CORRECT - Clean import organization
import { useState, useCallback } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Loader2, Check } from 'lucide-react'

import { Button } from '@/shared-components/ui/button'
import { Card } from '@/shared-components/ui/card'

import type { User } from '@/types'

import { api } from '@/api'
import { cn } from '@/utils'

import { useAuth } from '../hooks/useAuth'

import { UserCard } from './UserCard'

// ❌ WRONG - Do not use section comments
/* External libraries */
import { useState } from 'react'

/* Shared components */
import { Button } from '@/shared-components/ui/button'

/* Types */
import type { User } from '@/types'
```

**Import Order:**
1. External libraries (react, third-party packages)
2. Shared components (UI library, shared components)
3. Type imports
4. API clients and utilities
5. Feature-specific hooks
6. Local components

**Spacing:** Single blank line between different import groups
```

### Props Interface Guidelines
```typescript
// ✅ Good: Descriptive and specific
interface UserCardProps {
  user: User
  showActions?: boolean
  onEdit?: (user: User) => void
  onDelete?: (userId: string) => void
}

// ❌ Bad: Generic and unclear
interface CardProps {
  data: any
  show?: boolean
  onClick?: () => void
}
```

### Component Composition
```typescript
// ✅ Good: Compound component pattern
<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
    </DialogHeader>
    <DialogBody>Content</DialogBody>
    <DialogFooter>
      <Button>Action</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

// ❌ Bad: Monolithic component
<Dialog
  trigger="Open"
  title="Title"
  content="Content"
  actions={[{ label: 'Action', onClick: handler }]}
/>
```

---

## 🪝 Hooks Best Practices

### Custom Hook Guidelines
```typescript
// ✅ Good: Single responsibility, proper naming
export function useUserProfile(userId: string) {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchProfile() {
      try {
        setIsLoading(true)
        setError(null)
        const data = await userApi.getProfile(userId)
        setProfile(data)
      } catch (err) {
        setError(err as Error)
      } finally {
        setIsLoading(false)
      }
    }

    if (userId) {
      fetchProfile()
    }
  }, [userId])

  return { profile, isLoading, error }
}

// ✅ Good: Return object for multiple values
export function useAuth() {
  return {
    user,
    isAuthenticated,
    login,
    logout,
    isLoading,
  }
}

// ❌ Bad: Return array for multiple complex values
export function useAuth() {
  return [user, isAuthenticated, login, logout, isLoading] // Hard to remember order
}
```

### Hook Dependencies
```typescript
// ✅ Good: Proper dependency management
const memoizedCallback = useCallback(() => {
  doSomething(value)
}, [value]) // Include all dependencies

const memoizedValue = useMemo(() => {
  return expensiveCalculation(data)
}, [data]) // Include all dependencies

// ✅ Good: Stable references
const handleSubmit = useCallback((data: FormData) => {
  onSubmit?.(data)
}, [onSubmit])

// ❌ Bad: Missing dependencies
const memoizedCallback = useCallback(() => {
  doSomething(value)
}, []) // ESLint will warn about missing 'value'
```

---

## 📝 Form Handling

### Form Setup Pattern
```typescript
// ✅ Good: Complete form setup
const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

type FormData = z.infer<typeof schema>

export function RegistrationForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = async (data: FormData) => {
    try {
      await registerUser(data)
      toast.success('Registration successful!')
      form.reset()
    } catch (error) {
      if (error instanceof ValidationError) {
        // Set field-specific errors
        Object.entries(error.fieldErrors).forEach(([field, message]) => {
          form.setError(field as keyof FormData, { message })
        })
      } else {
        toast.error('Registration failed. Please try again.')
      }
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        {/* Form fields */}
      </form>
    </Form>
  )
}
```

### Field Component Pattern
```typescript
// ✅ Good: Reusable field component
interface FormFieldProps {
  name: string
  label: string
  placeholder?: string
  type?: 'text' | 'email' | 'password'
  description?: string
}

export function FormFieldInput({ name, label, placeholder, type = 'text', description }: FormFieldProps) {
  return (
    <FormField
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input
              type={type}
              placeholder={placeholder}
              {...field}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

// Usage
<FormFieldInput
  name="email"
  label="Email Address"
  type="email"
  placeholder="Enter your email"
  description="We'll never share your email"
/>
```

---

## 🔄 State Management

### Local State
```typescript
// ✅ Good: Appropriate local state usage
export function SearchInput() {
  const [query, setQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const debouncedQuery = useDebounce(query, 300)

  useEffect(() => {
    if (debouncedQuery) {
      setIsSearching(true)
      search(debouncedQuery).finally(() => setIsSearching(false))
    }
  }, [debouncedQuery])

  return (
    <div className="relative">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      {isSearching && <Spinner />}
    </div>
  )
}
```

### Global State (Zustand)
```typescript
// ✅ Good: Well-structured store
interface UserStore {
  // State
  users: User[]
  selectedUser: User | null
  filters: UserFilters

  // Actions
  setUsers: (users: User[]) => void
  selectUser: (user: User | null) => void
  updateFilters: (filters: Partial<UserFilters>) => void

  // Computed
  filteredUsers: User[]
}

export const useUserStore = create<UserStore>()((set, get) => ({
  // Initial state
  users: [],
  selectedUser: null,
  filters: {},

  // Actions
  setUsers: (users) => set({ users }),
  selectUser: (selectedUser) => set({ selectedUser }),
  updateFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters }
    })),

  // Computed values
  get filteredUsers() {
    const { users, filters } = get()
    return applyFilters(users, filters)
  },
}))

// ✅ Good: Selective subscriptions
export function UserList() {
  const users = useUserStore((state) => state.filteredUsers)
  const selectUser = useUserStore((state) => state.selectUser)

  // Component only re-renders when filteredUsers changes
}
```

### Server State (TanStack Query)
```typescript
// ✅ Good: Comprehensive query setup
export function useUsers(filters?: UserFilters) {
  return useQuery({
    queryKey: ['users', filters],
    queryFn: ({ signal }) => userApi.getUsers(filters, { signal }),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: (failureCount, error) => {
      // Don't retry on 4xx errors
      if (error.status >= 400 && error.status < 500) {
        return false
      }
      return failureCount < 3
    },
    enabled: !!filters, // Only run when filters exist
  })
}

export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: userApi.createUser,
    onSuccess: (newUser) => {
      // Update the users list
      queryClient.setQueryData(['users'], (old: User[] = []) => [...old, newUser])

      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: ['users'] })

      // Show success message
      toast.success('User created successfully!')
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to create user')
    },
  })
}
```

---

## 🎨 Styling Guidelines

### Tailwind CSS Best Practices
```typescript
// ✅ Good: Organized class names
const buttonVariants = cva(
  // Base styles
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// ✅ Good: Responsive design
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  {items.map(item => (
    <Card key={item.id} className="p-4 sm:p-6">
      <h3 className="text-lg font-semibold sm:text-xl">{item.title}</h3>
      <p className="text-sm text-muted-foreground sm:text-base">{item.description}</p>
    </Card>
  ))}
</div>

// ✅ Good: Conditional classes
<button
  className={cn(
    "px-4 py-2 rounded-md font-medium",
    isLoading && "opacity-50 cursor-not-allowed",
    variant === 'primary' && "bg-primary text-primary-foreground",
    variant === 'secondary' && "bg-secondary text-secondary-foreground",
    className
  )}
  disabled={isLoading}
>
  {isLoading ? 'Loading...' : 'Submit'}
</button>
```

### Theme Integration
```typescript
// ✅ Good: Use CSS custom properties
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --primary: 217.2 91.2% 59.8%;
  --primary-foreground: 222.2 84% 4.9%;
}

// ✅ Good: Theme-aware components
export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  )
}
```

---

## 🔒 Security Best Practices

### Input Validation
```typescript
// ✅ Good: Comprehensive validation
const createUserSchema = z.object({
  email: z
    .string()
    .email('Invalid email format')
    .max(255, 'Email too long'),

  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password too long')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      'Password must contain uppercase, lowercase, number, and special character'
    ),

  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name too long')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name contains invalid characters'),
})

// ✅ Good: Sanitize user input
import DOMPurify from 'dompurify'

export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'br'],
    ALLOWED_ATTR: ['href'],
  })
}
```

### Environment Variables
```typescript
// ✅ Good: Environment variable validation
const envSchema = z.object({
  VITE_API_URL: z.string().url(),
  VITE_TURNSTILE_SITE_KEY: z.string().min(1),
  VITE_ENVIRONMENT: z.enum(['development', 'staging', 'production']),
})

export const env = envSchema.parse({
  VITE_API_URL: import.meta.env.VITE_API_URL,
  VITE_TURNSTILE_SITE_KEY: import.meta.env.VITE_TURNSTILE_SITE_KEY,
  VITE_ENVIRONMENT: import.meta.env.VITE_ENVIRONMENT,
})

// ❌ Bad: Direct access without validation
const apiUrl = import.meta.env.VITE_API_URL // Could be undefined
```

### Authentication
```typescript
// ✅ Good: Secure token handling
export function useTokenManager() {
  const [token, setToken] = useState<string | null>(null)

  const saveToken = useCallback((newToken: string) => {
    // Store in httpOnly cookie (preferred) or secure localStorage
    setToken(newToken)

    // Set up automatic refresh
    scheduleTokenRefresh(newToken)
  }, [])

  const clearToken = useCallback(() => {
    setToken(null)
    // Clear from storage
    // Cancel refresh timers
  }, [])

  return { token, saveToken, clearToken }
}

// ✅ Good: Protected routes
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (!isAuthenticated) {
    return <Navigate to="/sign-in" replace />
  }

  return <>{children}</>
}
```

---

## 🧪 Testing Guidelines

### Component Testing
```typescript
// ✅ Good: Comprehensive component test
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { UserForm } from './UserForm'

describe('UserForm', () => {
  const mockOnSubmit = vi.fn()

  beforeEach(() => {
    mockOnSubmit.mockReset()
  })

  it('renders all form fields', () => {
    render(<UserForm onSubmit={mockOnSubmit} />)

    expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument()
  })

  it('validates required fields', async () => {
    render(<UserForm onSubmit={mockOnSubmit} />)

    fireEvent.click(screen.getByRole('button', { name: /submit/i }))

    await waitFor(() => {
      expect(screen.getByText(/name is required/i)).toBeInTheDocument()
      expect(screen.getByText(/email is required/i)).toBeInTheDocument()
    })

    expect(mockOnSubmit).not.toHaveBeenCalled()
  })

  it('submits valid form data', async () => {
    render(<UserForm onSubmit={mockOnSubmit} />)

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: 'John Doe' }
    })
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'john@example.com' }
    })

    fireEvent.click(screen.getByRole('button', { name: /submit/i }))

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'john@example.com'
      })
    })
  })
})
```

### Hook Testing
```typescript
// ✅ Good: Hook testing with renderHook
import { renderHook, act } from '@testing-library/react'
import { useCounter } from './useCounter'

describe('useCounter', () => {
  it('initializes with default value', () => {
    const { result } = renderHook(() => useCounter())

    expect(result.current.count).toBe(0)
  })

  it('initializes with custom value', () => {
    const { result } = renderHook(() => useCounter(10))

    expect(result.current.count).toBe(10)
  })

  it('increments count', () => {
    const { result } = renderHook(() => useCounter())

    act(() => {
      result.current.increment()
    })

    expect(result.current.count).toBe(1)
  })
})
```

---

## 📈 Performance Optimization

### Code Splitting
```typescript
// ✅ Good: Route-based code splitting
const Dashboard = lazy(() => import('@/features/dashboard'))
const Users = lazy(() => import('@/features/users'))

export function AppRoutes() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </Suspense>
  )
}

// ✅ Good: Component-based code splitting
const HeavyChart = lazy(() => import('./HeavyChart'))

export function Dashboard() {
  const [showChart, setShowChart] = useState(false)

  return (
    <div>
      <h1>Dashboard</h1>
      <Button onClick={() => setShowChart(true)}>Show Chart</Button>
      {showChart && (
        <Suspense fallback={<ChartSkeleton />}>
          <HeavyChart />
        </Suspense>
      )}
    </div>
  )
}
```

### Memoization
```typescript
// ✅ Good: Strategic memoization
export const UserCard = memo(({ user, onEdit, onDelete }: UserCardProps) => {
  const handleEdit = useCallback(() => {
    onEdit(user)
  }, [onEdit, user])

  const handleDelete = useCallback(() => {
    onDelete(user.id)
  }, [onDelete, user.id])

  return (
    <Card>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <Button onClick={handleEdit}>Edit</Button>
      <Button onClick={handleDelete}>Delete</Button>
    </Card>
  )
})

// ✅ Good: Expensive calculation memoization
export function DataAnalytics({ data }: { data: DataPoint[] }) {
  const analysis = useMemo(() => {
    return performComplexAnalysis(data)
  }, [data])

  return <AnalyticsChart data={analysis} />
}

// ❌ Bad: Over-memoization
const SimpleComponent = memo(({ text }: { text: string }) => {
  return <p>{text}</p> // Too simple to benefit from memoization
})
```

---

## 🚀 Deployment & Build

### Environment Configuration
```typescript
// ✅ Good: Environment-specific builds
// vite.config.ts
export default defineConfig(({ mode }) => ({
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  build: {
    sourcemap: mode === 'development',
    minify: mode === 'production',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['@radix-ui/react-dialog', '@radix-ui/react-popover'],
        },
      },
    },
  },
}))
```

### Bundle Analysis
```bash
# ✅ Good: Regular bundle analysis
npm run build
npx vite-bundle-analyzer dist

# Check for:
# - Large dependencies that could be code-split
# - Duplicate dependencies
# - Unused code
# - Heavy components that could be lazy-loaded
```

---

## 📚 Documentation

### Code Documentation
```typescript
/**
 * Custom hook for managing user authentication state and operations.
 *
 * @example
 * ```tsx
 * function LoginForm() {
 *   const { login, isLoading, error } = useAuth()
 *
 *   const handleSubmit = async (credentials) => {
 *     await login(credentials)
 *   }
 *
 *   return (
 *     <form onSubmit={handleSubmit}>
 *       {error && <Alert>{error.message}</Alert>}
 *       <Button disabled={isLoading}>Login</Button>
 *     </form>
 *   )
 * }
 * ```
 *
 * @returns Authentication state and methods
 */
export function useAuth() {
  // Implementation
}

/**
 * Formats a date according to the user's locale preferences.
 *
 * @param date - The date to format
 * @param options - Intl.DateTimeFormat options
 * @returns Formatted date string
 *
 * @example
 * formatDate(new Date(), { dateStyle: 'medium' }) // "Jan 15, 2024"
 */
export function formatDate(
  date: Date,
  options: Intl.DateTimeFormatOptions = {}
): string {
  return new Intl.DateTimeFormat('en-US', options).format(date)
}
```

---

Remember: These are guidelines, not rigid rules. Use judgment and adapt based on specific project needs and team preferences.