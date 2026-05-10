export interface TokenPayloadDto {
  expiresIn: number
  token: string
}

export interface RefreshTokenRequest {
  refreshToken: string
  sessionId: string
}

export interface RefreshTokenResponse {
  accessToken: TokenPayloadDto
  refreshToken: string
}

export interface VerifyEmailRequest {
  hash: string
  sessionId: string
}
