export const APP_CONSTANTS = {
  // App metadata
  APP_NAME: 'React Vite Boilerplate',
  APP_DESCRIPTION:
    'Production-ready React 19 + Vite + TanStack scaffold with auth, i18n, theming, and a shadcn/ui component library.',
  APP_VERSION: '0.1.0',

  // Pagination
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 50,
  CUSTOM_FIELDS_MIN_FIELDS_FOR_PAGINATION: 6,
  CUSTOM_FIELDS_FIELDS_PER_PAGE: 4,

  // File uploads
  MAX_FILE_SIZE: 10 * 1024 * 1024,
  MAX_IMAGE_SIZE: 5 * 1024 * 1024,
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  ALLOWED_IMAGE_EXTENSIONS: ['.png', '.jpg', '.jpeg', '.webp'],
  ALLOWED_ATTACHMENT_TYPES: [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'text/plain',
    'text/csv',
  ],

  // UI constants
  SIDEBAR_WIDTH: 240,
  HEADER_HEIGHT: 64,

  // API
  DEFAULT_API_TIMEOUT: 10000,

  // Cache
  DEFAULT_CACHE_TIME: 5 * 60 * 1000, // 5 minutes

  // Animation
  DEFAULT_ANIMATION_DURATION: 300,

  // Debounce delays
  SEARCH_DEBOUNCE_DELAY: 300,
  SAVE_DEBOUNCE_DELAY: 1000,
} as const

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const

export const LOCAL_STORAGE_KEYS = {
  THEME: 'app-theme',
  LANGUAGE: 'app-language',
  USER_PREFERENCES: 'user-preferences',
} as const

export const COOKIE_KEYS = {
  SIDEBAR_STATE: 'sidebar_state',
} as const

/* Auth Constants */

export const AUTH_ROUTES = {
  SIGN_IN: '/sign-in',
  SIGN_UP: '/sign-up',
  FORGOT_PASSWORD: '/forgot-password',
  OTP: '/otp',
  SIGN_IN_2: '/sign-in-2',
} as const

export const AUTH_STORAGE_KEYS = {
  ACCESS_TOKEN: 'auth_access_token',
  REFRESH_TOKEN: 'auth_refresh_token',
  USER: 'auth_user',
} as const

export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: 'Invalid email or password',
  EMAIL_NOT_FOUND: 'No account found with this email',
  ACCOUNT_LOCKED: 'Your account has been locked',
  TOKEN_EXPIRED: 'Your session has expired. Please sign in again.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
} as const

export const PASSWORD_REQUIREMENTS = {
  MIN_LENGTH: 7,
  REQUIRES_UPPERCASE: true,
  REQUIRES_LOWERCASE: true,
  REQUIRES_NUMBER: true,
  REQUIRES_SPECIAL_CHAR: false,
} as const

/* Font Constants */

/**
 * List of available font names (visit the url `/settings/appearance`).
 * This array is used to generate dynamic font classes (e.g., `font-inter`, `font-manrope`).
 *
 * 📝 How to Add a New Font (Tailwind v4+):
 * 1. Add the font name here.
 * 2. Update the `<link>` tag in 'index.html' to include the new font from Google Fonts (or any other source).
 * 3. Add the new font family to 'index.css' using the `@theme inline` and `font-family` CSS variable.
 */
export const FONTS = ['inter', 'manrope', 'system'] as const
