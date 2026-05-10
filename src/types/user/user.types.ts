export enum SystemRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export enum MembershipRole {
  OWNER = 'OWNER',
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  LEAD = 'LEAD',
  OPERATOR = 'OPERATOR',
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string | null
  avatar?: string | null
  bio?: string | null
  isEmailVerified?: boolean
  isActive?: boolean
  twoFactorEnabled: boolean
  systemRole?: SystemRole
  membershipRole?: MembershipRole | null
  pendingEmail?: string | null
  settings?: { language?: string | null } | null
  createdAt: Date | string
  updatedAt: Date | string
}

export interface UpdateUserRequest {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  systemRole?: SystemRole
}

export interface UpdateProfileRequest {
  firstName?: string
  lastName?: string
  phone?: string
  bio?: string
  language?: string
}

export interface RequestEmailChangeRequest {
  email: string
}

export interface ConfirmEmailChangeRequest {
  hash: string
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

export interface UserSummary {
  id: string
  firstName: string
  lastName: string
  email: string
  avatar?: string | null
}
