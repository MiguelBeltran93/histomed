import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { IUserRepository, USER_REPOSITORY } from '../../../domain/repositories/user.repository.interface'
import type { UserEntity } from '../../../domain/entities/user.entity'

@Injectable()
export class GetProfileUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository
  ) {}

  async execute(userId: string): Promise<UserEntity> {
    const user = await this.userRepository.findById(userId)
    if (!user) throw new NotFoundException('User not found')
    return user
  }
}
