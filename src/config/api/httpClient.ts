import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'
import i18n from '@/i18n'
import { useAuthStore } from '@/store/slices/authStore'
import i18next from 'i18next'
import { toast } from 'sonner'

/**
 * Backend error response structure
 * Matches NestJS error filters output
 */
interface BackendErrorResponse {
  success: false
  statusCode: number
  errorCode: string
  message: string
  errors?: Array<{
    property: string
    constraints: Record<string, string>
  }>
  timestamp: number
  path: string
}

/**
 * Backend success response structure
 * Matches SuccessResponseInterceptor output
 */
interface BackendSuccessResponse<T = unknown> {
  success: true
  statusCode: number
  data: T
  message?: string
  timestamp: number
  path: string
}

/* Create axios instance with default config */
const httpClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})
/* Token refresh queue management */
let isRefreshing = false
let failedQueue: Array<{
  resolve: (value: unknown) => void
  reject: (reason: unknown) => void
}> = []

function processQueue(error: unknown, token: string | null) {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error)
    } else {
      resolve(token)
    }
  })

  failedQueue = []
}

/**
 * Request interceptor - Add auth token to all requests
 */
httpClient.interceptors.request.use(
  (config) => {
    const { accessToken } = useAuthStore.getState()

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`
    }

    config.headers['x-lang'] = i18n.language || 'en'

    return config
  },
  (error) => Promise.reject(error)
)

httpClient.interceptors.response.use(
  (response) => {
    /* Unwrap backend success response wrapper */
    /* Backend: { success: true, data: actualData, message?, ... } */
    /* Frontend: actualData or { message } if data is null */
    if (response.data?.success === true && 'data' in response.data) {
      const successResponse = response.data as BackendSuccessResponse
      /* If data is null but message exists, return message object */
      if (successResponse.data === null && successResponse.message) {
        response.data = { message: successResponse.message }
      } else {
        response.data = successResponse.data
      }
    }

    return response
  },
  async (error) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean
    }

    const requestUrl = originalRequest.url || ''
    const isAuthEndpoint =
      requestUrl.includes('/auth/login') ||
      requestUrl.includes('/auth/register') ||
      requestUrl.includes('/auth/google') ||
      requestUrl.includes('/auth/2fa')

    const isUnauthorized = error.response && error.response.status === 401
    const shouldRefresh =
      isUnauthorized && !originalRequest._retry && !isAuthEndpoint

    if (shouldRefresh) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        }).then(() => {
          const currentState = useAuthStore.getState()

          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${currentState.accessToken}`
          }

          return httpClient(originalRequest)
        })
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        const authState = useAuthStore.getState()

        if (!authState.refreshToken || !authState.sessionId) {
          throw new Error('No refresh token or session ID available')
        }

        const baseUrl = import.meta.env.VITE_API_BASE_URL || '/v1'
        const refreshResponse = await fetch(`${baseUrl}/auth/refresh`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            refreshToken: authState.refreshToken,
            sessionId: authState.sessionId,
          }),
        })

        if (!refreshResponse.ok) {
          throw new Error('Token refresh failed')
        }

        const responseData = await refreshResponse.json()
        const data = responseData.data || responseData

        /* Update tokens in store */
        const { setTokens } = useAuthStore.getState()

        setTokens({
          token: data.accessToken.token,
          expiresIn: data.accessToken.expiresIn,
          refreshToken: data.refreshToken,
        })

        /* Process queued requests */
        processQueue(null, data.accessToken.token)

        /* Retry original request */
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${data.accessToken.token}`
        }

        return httpClient(originalRequest)
      } catch (refreshError) {
        /* Refresh failed - logout user */
        processQueue(refreshError, null)
        const { reset } = useAuthStore.getState()
        reset()
        toast.error(
          i18next.t(
            'sessionExpiredPleaseSignInAgain',
            'Session expired. Please sign in again.'
          )
        )
        window.location.href = '/sign-in'
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    /* Extract backend error response */
    const errorResponse = error.response?.data as
      | BackendErrorResponse
      | undefined

    /* Handle validation errors (422) - field-specific errors */
    if (errorResponse?.errors && Array.isArray(errorResponse.errors)) {
      const formattedError = new Error(errorResponse.message)
      Object.assign(formattedError, {
        response: {
          data: {
            message: errorResponse.message,
            errorCode: errorResponse.errorCode,
            errors: errorResponse.errors,
            statusCode: errorResponse.statusCode,
          },
          status: errorResponse.statusCode,
        },
      })
      return Promise.reject(formattedError)
    }

    /* Extract error message from backend response */
    const errorMessage =
      errorResponse?.message ||
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred'

    const errorCode =
      errorResponse?.errorCode || error.response?.data?.errorCode

    /* Create formatted error with backend error structure */
    const formattedError = new Error(errorMessage)
    Object.assign(formattedError, {
      response: {
        data: {
          message: errorMessage,
          errorCode: errorCode,
          statusCode: error.response?.status,
        },
        status: error.response?.status,
      },
    })

    /* Show toast for common errors (avoid duplicates on auth endpoints) */
    if (!isAuthEndpoint) {
      if (error.response?.status === 403) {
        toast.error(
          i18next.t(
            'youDoNotHavePermissionToPerformThisAction',
            'You do not have permission to perform this action'
          )
        )
      } else if (error.response?.status >= 500) {
        toast.error(
          i18next.t(
            'serverErrorPleaseTryAgainLater',
            'Server error. Please try again later.'
          )
        )
      }
    }

    /* Handle network errors */
    if (error.code === 'ECONNABORTED') {
      toast.error(
        i18next.t(
          'requestTimeoutPleaseTryAgain',
          'Request timeout. Please try again.'
        )
      )
    } else if (error.code === 'ERR_NETWORK') {
      toast.error(
        i18next.t(
          'networkErrorPleaseCheckYourConnection',
          'Network error. Please check your connection.'
        )
      )
    }

    return Promise.reject(formattedError)
  }
)

export { httpClient }
