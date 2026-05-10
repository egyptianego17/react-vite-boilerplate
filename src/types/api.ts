/* Common API Types */

export interface ApiResponse<T = unknown> {
  success: boolean
  data: T
  message?: string
}

export interface ApiError {
  success: false
  statusCode: number
  errorCode: string
  message: string
  errors?: ValidationError[]
  timestamp: number
  path: string
}

export interface ValidationError {
  field: string
  message: string
  value?: unknown
}

export interface PageDto<T> {
  data: T[]
  meta: {
    page: number
    take: number
    itemCount: number
    pageCount: number
    hasPreviousPage: boolean
    hasNextPage: boolean
  }
}

export interface PageOptionsDto {
  page?: number
  take?: number
  order?: 'ASC' | 'DESC'
  orderBy?: string
  search?: string
}

export interface MessageResponse {
  message: string
}

/* Error handling types for form error handlers */

/* Validation error structure from backend (matches httpClient lines 14-17) */
export interface ApiValidationError {
  property: string
  constraints: Record<string, string>
}

/* Error response data structure (matches httpClient formatting on lines 188-193, 214-218) */
export interface ApiErrorData {
  message: string
  errorCode?: string
  statusCode?: number
  errors?: ApiValidationError[]
}

/* Full error structure - Error with response property (matches httpClient lines 186-196, 211-221) */
export interface FormattedApiError extends Error {
  response?: {
    data: ApiErrorData
    status: number
  }
}

/* Type guard to check if error is FormattedApiError */
export function isFormattedApiError(
  error: unknown
): error is FormattedApiError {
  return (
    error instanceof Error &&
    'response' in error &&
    typeof error.response === 'object' &&
    error.response !== null &&
    'data' in error.response
  )
}
