import { Module } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'
import { PrismaUserRepository } from '../infrastructure/database/repositories/prisma-user.repository'
import { USER_REPOSITORY } from '../domain/repositories/user.repository.interface'

@Module({
  providers: [
    {
      provide: PrismaClient,
      useFactory: () => {
        const prisma = new PrismaClient()
        prisma.$connect()
        return prisma
      },
    },
    {
      provide: USER_REPOSITORY,
      useClass: PrismaUserRepository,
    },
  ],
  exports: [USER_REPOSITORY],
})
export class UsersModule {}
