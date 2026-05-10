import { httpClient } from '@/config/api/httpClient'
import { useAuthStore } from '@/store/slices/authStore'
import type {
  LoginResponse,
  LoginSuccessResponse,
  RegisterResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  VerifyEmailRequest,
  ForgotPasswordResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
  TwoFactorSetupResponse,
  EnableTwoFactorRequest,
  TwoFactorEnabledResponse,
  VerifyTwoFactorRequest,
  DisableTwoFactorRequest,
  MessageResponse,
  RecoveryCodesResponse,
  User,
  GoogleLoginRequest,
} from '@/types'
import type {
  LoginRequest,
  RegisterRequest,
  ForgotPasswordRequest,
  ResendVerificationRequest,
} from '@/validation-schemas/auth'

/* Authentication */

/**
 * Login endpoint
 * Returns either LoginSuccessResponse or LoginTwoFactorResponse
 */
export const login = async (
  credentials: LoginRequest
): Promise<LoginResponse> => {
  const sessionId = useAuthStore.getState().sessionId
  const response = await httpClient.post<LoginResponse>('/auth/login', {
    ...credentials,
    sessionId,
  })
  return response.data
}

/**
 * Google OAuth login endpoint
 * Backend: POST /auth/google/login
 */
export const googleLogin = async (
  request: GoogleLoginRequest
): Promise<LoginSuccessResponse> => {
  const sessionId = useAuthStore.getState().sessionId
  const response = await httpClient.post<LoginSuccessResponse>(
    '/auth/google/login',
    {
      ...request,
      sessionId,
    }
  )
  return response.data
}

/**
 * Register/Sign up endpoint
 * Backend: POST /auth/register
 */
export const register = async (
  credentials: RegisterRequest
): Promise<RegisterResponse> => {
  const sessionId = useAuthStore.getState().sessionId
  const response = await httpClient.post<RegisterResponse>('/auth/register', {
    ...credentials,
    sessionId,
  })
  return response.data
}

/**
 * Logout endpoint
 */
export const logout = async (): Promise<void> => {
  const sessionId = useAuthStore.getState().sessionId
  await httpClient.post('/auth/logout', { sessionId })
}

/* Email Verification */

/**
 * Verify email with 16-char OTP code
 * Backend: POST /auth/verify-email
 */
export const verifyEmail = async (
  request: VerifyEmailRequest
): Promise<LoginSuccessResponse> => {
  const response = await httpClient.post<LoginSuccessResponse>(
    '/auth/verify-email',
    request
  )
  return response.data
}

/**
 * Resend verification email
 * Backend: POST /auth/resend-verification
 */
export const resendVerification = async (
  email: string
): Promise<{ message: string }> => {
  const request: ResendVerificationRequest = { email }
  const response = await httpClient.post<{ message: string }>(
    '/auth/resend-verification',
    request
  )
  return response.data
}

/* Token Management */

/**
 * Refresh access token using refresh token
 */
export const refreshToken = async (
  refreshToken: string
): Promise<RefreshTokenResponse> => {
  const sessionId = useAuthStore.getState().sessionId
  const response = await httpClient.post<RefreshTokenResponse>(
    '/auth/refresh',
    { refreshToken, sessionId } satisfies RefreshTokenRequest
  )
  return response.data
}

/* Profile Management */

/**
 * Get current user profile with permissions
 */
export const getProfile = async (): Promise<User> => {
  const response = await httpClient.get<User>('/users/me')
  return response.data
}

/* Password Reset */

/**
 * Request password reset - Send forgot password email
 * Backend: POST /auth/forgot-password
 */
export const requestPasswordReset = async (
  request: ForgotPasswordRequest
): Promise<ForgotPasswordResponse> => {
  const response = await httpClient.post<ForgotPasswordResponse>(
    '/auth/forgot-password',
    request
  )
  return response.data
}

/**
 * Reset password with hash token from email
 * Backend: POST /auth/reset-password
 */
export const resetPassword = async (
  request: ResetPasswordRequest
): Promise<ResetPasswordResponse> => {
  const response = await httpClient.post<ResetPasswordResponse>(
    '/auth/reset-password',
    request
  )
  return response.data
}

/* Two-Factor Authentication */

/**
 * Setup 2FA - Get QR code and secret
 * Backend: POST /auth/2fa/setup
 */
export const setupTwoFactor = async (): Promise<TwoFactorSetupResponse> => {
  const response =
    await httpClient.post<TwoFactorSetupResponse>('/auth/2fa/setup')
  return response.data
}

/**
 * Enable 2FA - Verify TOTP code and enable 2FA
 * Backend: POST /auth/2fa/enable
 */
export const enableTwoFactor = async (
  request: EnableTwoFactorRequest
): Promise<TwoFactorEnabledResponse> => {
  const response = await httpClient.post<TwoFactorEnabledResponse>(
    '/auth/2fa/enable',
    request
  )
  return response.data
}

/**
 * Verify 2FA code during login
 * Backend: POST /auth/2fa/verify
 */
export const verifyTwoFactor = async (
  request: VerifyTwoFactorRequest
): Promise<LoginSuccessResponse> => {
  const sessionId = useAuthStore.getState().sessionId
  const response = await httpClient.post<LoginSuccessResponse>(
    '/auth/2fa/verify',
    {
      ...request,
      sessionId,
    }
  )
  return response.data
}

/**
 * Disable 2FA
 * Backend: POST /auth/2fa/disable
 */
export const disableTwoFactor = async (
  request: DisableTwoFactorRequest
): Promise<MessageResponse> => {
  const response = await httpClient.post<MessageResponse>(
    '/auth/2fa/disable',
    request
  )
  return response.data
}

/**
 * Regenerate recovery codes
 * Backend: POST /auth/2fa/recovery-codes/regenerate
 */
export const regenerateRecoveryCodes = async (
  password: string
): Promise<RecoveryCodesResponse> => {
  const response = await httpClient.post<RecoveryCodesResponse>(
    '/auth/2fa/recovery-codes/regenerate',
    { password }
  )
  return response.data
}

/* Grouped exports for convenience */
export const authApi = {
  login,
  googleLogin,
  register,
  verifyEmail,
  resendVerification,
  logout,
  refreshToken,
  getProfile,
  requestPasswordReset,
  resetPassword,
  setupTwoFactor,
  enableTwoFactor,
  verifyTwoFactor,
  disableTwoFactor,
  regenerateRecoveryCodes,
}
