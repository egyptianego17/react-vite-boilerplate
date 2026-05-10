export interface ForgotPasswordResponse {
  message: string
}

export interface ResetPasswordRequest {
  hash: string
  password: string
}

export interface ResetPasswordResponse {
  message: string
}
