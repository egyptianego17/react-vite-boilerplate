import type { User } from '@/types'
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

/**
 * Persisted state type (only data fields, no methods)
 */
type PersistedAuthState = {
  user: User | null
  accessToken: string
  refreshToken: string
  tokenExpires: number
  tempToken: string
  sessionId: string
  isInitialized: boolean
}

/**
 * Generate a unique session ID for this browser
 * Uses localStorage to ensure all tabs share the same session
 */
const getOrCreateSessionId = (): string => {
  const SESSION_ID_KEY = 'auth-session-id'
  let sessionId = localStorage.getItem(SESSION_ID_KEY)
  if (!sessionId) {
    sessionId = crypto.randomUUID()
    localStorage.setItem(SESSION_ID_KEY, sessionId)
  }
  return sessionId
}

/**
 * Browser-wide storage adapter for Zustand persist middleware
 * Uses localStorage to share auth state across all tabs in the same browser
 * Different browsers maintain separate sessions
 */
const localStorageAdapter = createJSONStorage<PersistedAuthState>(() => ({
  getItem: (name: string): string | null => {
    return localStorage.getItem(name)
  },
  setItem: (name: string, value: string): void => {
    localStorage.setItem(name, value)
  },
  removeItem: (name: string): void => {
    localStorage.removeItem(name)
  },
}))

/**
 * Token management interface
 */
interface TokenData {
  token: string
  expiresIn: number
  refreshToken: string
}

/**
 * Authentication state interface
 * Manages user authentication, tokens, and session state
 */
interface AuthState {
  /* User Data */
  user: User | null

  /* Token Management */
  accessToken: string
  refreshToken: string
  tokenExpires: number
  tempToken: string

  /* Session Management - unique per browser tab */
  sessionId: string

  /* Initialization State */
  isInitialized: boolean

  /* Actions - User Management */
  setUser: (user: User | null) => void
  updateUserProfile: (user: User) => void

  /* Actions - Token Management */
  setTokens: (tokens: TokenData) => void
  setAccessToken: (accessToken: string) => void
  setTempToken: (tempToken: string) => void
  clearTempToken: () => void

  /* Actions - Session Management */
  getSessionId: () => string
  isTokenExpired: () => boolean
  setInitialized: () => void
  reset: () => void
}

/**
 * Initial authentication state
 */
const initialState = {
  user: null,
  accessToken: '',
  refreshToken: '',
  tokenExpires: 0,
  tempToken: '',
  sessionId: getOrCreateSessionId(),
  isInitialized: false,
}

/**
 * Authentication store
 *
 * Manages user authentication state including user data, access tokens,
 * refresh tokens, and temporary tokens for 2FA flow.
 *
 * Uses Zustand persist middleware with localStorage for browser-wide
 * token management. All tabs in the same browser share the same session.
 * Different browsers maintain separate sessions.
 *
 * @example
 * ```typescript
 * const { user, setUser, setTokens, reset } = useAuthStore()
 *
 * // Login
 * setUser(userData)
 * setTokens({ token, expiresIn, refreshToken })
 *
 * // Logout
 * reset()
 *
 * // Check authentication
 * const isAuthenticated = !!user && !!accessToken && !isTokenExpired()
 * ```
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      ...initialState,

      /* User Management Actions */
      setUser: (user) => set({ user }),

      updateUserProfile: (user) => set({ user }),

      /* Token Management Actions */
      setTokens: (tokens) =>
        set({
          accessToken: tokens.token,
          refreshToken: tokens.refreshToken,
          tokenExpires: Date.now() + tokens.expiresIn * 1000,
        }),

      setAccessToken: (accessToken) => set({ accessToken }),

      setTempToken: (tempToken) => set({ tempToken }),

      clearTempToken: () => set({ tempToken: '' }),

      /* Session Management Actions */
      getSessionId: () => get().sessionId,

      isTokenExpired: () => {
        const { tokenExpires } = get()
        return Date.now() >= tokenExpires
      },

      setInitialized: () => set({ isInitialized: true }),

      reset: () => set({ ...initialState, sessionId: getOrCreateSessionId() }),
    }),
    {
      name: 'auth-storage',
      storage: localStorageAdapter,
      /* Only persist authentication data, not computed values */
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        tokenExpires: state.tokenExpires,
        tempToken: state.tempToken,
        sessionId: state.sessionId,
        isInitialized: state.isInitialized,
      }),
      onRehydrateStorage: () => (state) => {
        /* Mark as initialized after rehydration from localStorage */
        if (state) {
          state.isInitialized = true
        }
      },
    }
  )
)

export const useCurrentUser = (): User | null => {
  return useAuthStore((state) => state.user)
}
