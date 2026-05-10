import type { User } from '../user/user.types'
import type { TokenPayloadDto } from './tokens.types'

export interface LoginSuccessResponse {
  user: User
  accessToken: TokenPayloadDto
  refreshToken: string
  sessionId?: string
}

export interface LoginTwoFactorResponse {
  requiresTwoFactor: true
  tempToken: string
  user: User
}

export type LoginResponse = LoginSuccessResponse | LoginTwoFactorResponse

export function requiresTwoFactor(
  response: LoginResponse
): response is LoginTwoFactorResponse {
  return 'requiresTwoFactor' in response && response.requiresTwoFactor === true
}

export type RegisterResponse = { message: string }
