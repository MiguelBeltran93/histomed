import type { UserRole } from '@histomed/shared'

export class UserEntity {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly passwordHash: string,
    public readonly role: UserRole,
    public readonly isActive: boolean,
    public readonly isEmailVerified: boolean,
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

  static create(props: {
    id: string
    email: string
    passwordHash: string
    role?: UserRole
    isActive?: boolean
    isEmailVerified?: boolean
    createdAt?: Date
    updatedAt?: Date
  }): UserEntity {
    return new UserEntity(
      props.id,
      props.email,
      props.passwordHash,
      props.role ?? 'patient',
      props.isActive ?? true,
      props.isEmailVerified ?? false,
      props.createdAt ?? new Date(),
      props.updatedAt ?? new Date()
    )
  }

  isDoctor(): boolean {
    return this.role === 'doctor'
  }

  canLogin(): boolean {
    return this.isActive
  }
}
