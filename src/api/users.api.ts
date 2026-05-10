import { httpClient } from '@/config/api/httpClient'
import type {
  User,
  UpdateUserRequest,
  UpdateProfileRequest,
  ChangePasswordRequest,
  RequestEmailChangeRequest,
  ConfirmEmailChangeRequest,
} from '@/types'

/**
 * Update an existing user
 */
export const updateUser = async (
  id: string,
  data: UpdateUserRequest
): Promise<User> => {
  const response = await httpClient.patch<User>(`/users/${id}`, data)
  return response.data
}

/**
 * Update current user profile
 */
export const updateProfile = async (
  data: UpdateProfileRequest
): Promise<User> => {
  const response = await httpClient.patch<User>('/users/me', data)
  return response.data
}

/**
 * Upload current user avatar
 */
export const uploadAvatar = async (file: File): Promise<User> => {
  const formData = new FormData()
  formData.append('avatar', file)
  const response = await httpClient.patch<User>('/users/me/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

/**
 * Delete current user avatar
 */
export const deleteAvatar = async (): Promise<User> => {
  const response = await httpClient.delete<User>('/users/me/avatar')
  return response.data
}

/**
 * Change current user password
 */
export const changePassword = async (
  data: ChangePasswordRequest
): Promise<void> => {
  await httpClient.patch('/users/me/password', data)
}

/**
 * Request email change - sends verification to new address
 */
export const requestEmailChange = async (
  email: string
): Promise<{ message: string }> => {
  const request: RequestEmailChangeRequest = { email }
  const response = await httpClient.post<{ message: string }>(
    '/users/me/request-email-change',
    request
  )
  return response.data
}

/**
 * Confirm email change with OTP code
 */
export const confirmEmailChange = async (hash: string): Promise<User> => {
  const request: ConfirmEmailChangeRequest = { hash }
  const response = await httpClient.post<User>(
    '/users/me/confirm-email-change',
    request
  )
  return response.data
}

/**
 * Update current user settings
 */
export const updateSettings = async (data: {
  language?: string
}): Promise<User> => {
  const response = await httpClient.patch<User>('/users/me/settings', data)
  return response.data
}

export const usersApi = {
  updateUser,
  updateProfile,
  uploadAvatar,
  deleteAvatar,
  changePassword,
  requestEmailChange,
  confirmEmailChange,
  updateSettings,
}
