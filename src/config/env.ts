interface AppConfig {
  API_BASE_URL: string
  API_TIMEOUT: number
  APP_NAME: string
  APP_VERSION: string
  ENVIRONMENT: 'development' | 'staging' | 'production'
  DEBUG: boolean
  AUTH: {
    GOOGLE_CLIENT_ID?: string
    TURNSTILE_SITE_KEY?: string
  }
  FEATURE_FLAGS: {
    ENABLE_ANALYTICS: boolean
    ENABLE_ERROR_REPORTING: boolean
    ENABLE_DARK_MODE: boolean
  }
}

export const config: AppConfig = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/v1',
  API_TIMEOUT: Number(import.meta.env.VITE_API_TIMEOUT) || 10000,
  APP_NAME: import.meta.env.VITE_APP_NAME || 'React Vite Boilerplate',
  APP_VERSION: import.meta.env.VITE_APP_VERSION || '0.1.0',
  ENVIRONMENT:
    (import.meta.env.VITE_ENVIRONMENT as AppConfig['ENVIRONMENT']) ||
    'development',
  DEBUG: import.meta.env.VITE_DEBUG === 'true' || import.meta.env.DEV,
  AUTH: {
    GOOGLE_CLIENT_ID: import.meta.env.VITE_GOOGLE_CLIENT_ID,
    TURNSTILE_SITE_KEY: import.meta.env.VITE_TURNSTILE_SITE_KEY,
  },
  FEATURE_FLAGS: {
    ENABLE_ANALYTICS: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
    ENABLE_ERROR_REPORTING:
      import.meta.env.VITE_ENABLE_ERROR_REPORTING === 'true',
    ENABLE_DARK_MODE: import.meta.env.VITE_ENABLE_DARK_MODE !== 'false',
  },
}

// Environment validation
const requiredEnvVars = ['VITE_API_BASE_URL']
const missingEnvVars = requiredEnvVars.filter(
  (varName) => !import.meta.env[varName]
)

if (missingEnvVars.length > 0 && config.ENVIRONMENT === 'production') {
  throw new Error(
    `Missing required environment variables: ${missingEnvVars.join(', ')}`
  )
}
