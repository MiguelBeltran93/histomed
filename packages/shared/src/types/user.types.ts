import type { UserRole } from './auth.types'

export interface Profile {
  id: string
  userId: string
  firstName: string
  lastName: string
  dateOfBirth?: string
  phone?: string
  avatarUrl?: string
  bloodType?: string
  allergies?: string[]
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  email: string
  role: UserRole
  isActive: boolean
  isEmailVerified: boolean
  profile?: Profile
  createdAt: string
  updatedAt: string
}
