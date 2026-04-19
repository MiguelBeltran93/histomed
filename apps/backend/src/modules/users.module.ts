import { Module } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'
import { PrismaUserRepository } from '../infrastructure/database/repositories/prisma-user.repository'
import { USER_REPOSITORY } from '../domain/repositories/user.repository.interface'
import { GetProfileUseCase } from '../application/users/use-cases/get-profile.use-case'
import { UsersController } from '../presentation/controllers/users.controller'

@Module({
  controllers: [UsersController],
  providers: [
    GetProfileUseCase,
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
  exports: [USER_REPOSITORY, PrismaClient],
})
export class UsersModule {}
