import type { UserEntity } from '../entities/user.entity'

export interface IUserRepository {
  findById(id: string): Promise<UserEntity | null>
  findByEmail(email: string): Promise<UserEntity | null>
  create(user: UserEntity): Promise<UserEntity>
  update(id: string, data: Partial<UserEntity>): Promise<UserEntity>
  delete(id: string): Promise<void>
  existsByEmail(email: string): Promise<boolean>
}

export const USER_REPOSITORY = Symbol('IUserRepository')
