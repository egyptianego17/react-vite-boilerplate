export interface TwoFactorSetupResponse {
  qrCode: string
  secret: string
}

export interface EnableTwoFactorRequest {
  secret: string
  code: string
  password: string
}

export interface TwoFactorEnabledResponse {
  message: string
  recoveryCodes: string[]
}

export interface VerifyTwoFactorRequest {
  tempToken: string
  code: string
}

export interface DisableTwoFactorRequest {
  password: string
}

export interface RecoveryCodesResponse {
  recoveryCodes: string[]
}
