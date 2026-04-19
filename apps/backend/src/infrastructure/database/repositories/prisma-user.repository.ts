import { Injectable } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'
import { IUserRepository } from '../../../domain/repositories/user.repository.interface'
import { UserEntity } from '../../../domain/entities/user.entity'
import type { UserRole } from '@histomed/shared'

@Injectable()
export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { id } })
    if (!user) return null
    return this.toEntity(user)
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { email } })
    if (!user) return null
    return this.toEntity(user)
  }

  async create(entity: UserEntity): Promise<UserEntity> {
    const user = await this.prisma.user.create({
      data: {
        id: entity.id,
        email: entity.email,
        passwordHash: entity.passwordHash,
        role: entity.role,
        isActive: entity.isActive,
        isEmailVerified: entity.isEmailVerified,
      },
    })
    return this.toEntity(user)
  }

  async update(id: string, data: Partial<UserEntity>): Promise<UserEntity> {
    const user = await this.prisma.user.update({
      where: { id },
      data: {
        ...(data.isActive !== undefined && { isActive: data.isActive }),
        ...(data.isEmailVerified !== undefined && { isEmailVerified: data.isEmailVerified }),
      },
    })
    return this.toEntity(user)
  }

  async delete(id: string): Promise<void> {
    await this.prisma.user.delete({ where: { id } })
  }

  async existsByEmail(email: string): Promise<boolean> {
    const count = await this.prisma.user.count({ where: { email } })
    return count > 0
  }

  private toEntity(raw: {
    id: string
    email: string
    passwordHash: string
    role: string
    isActive: boolean
    isEmailVerified: boolean
    createdAt: Date
    updatedAt: Date
  }): UserEntity {
    return UserEntity.create({
      id: raw.id,
      email: raw.email,
      passwordHash: raw.passwordHash,
      role: raw.role as UserRole,
      isActive: raw.isActive,
      isEmailVerified: raw.isEmailVerified,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    })
  }
}
