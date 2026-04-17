import { Inject, Injectable, ConflictException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
import { IUserRepository, USER_REPOSITORY } from '../../../domain/repositories/user.repository.interface'
import { UserEntity } from '../../../domain/entities/user.entity'
import type { AuthTokens } from '@histomed/shared'
import type { RegisterDto } from '../dtos/register.dto'

@Injectable()
export class RegisterUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    private readonly jwtService: JwtService
  ) {}

  async execute(dto: RegisterDto): Promise<AuthTokens> {
    const exists = await this.userRepository.existsByEmail(dto.email)
    if (exists) {
      throw new ConflictException('Email already in use')
    }

    const passwordHash = await bcrypt.hash(dto.password, 12)
    const user = UserEntity.create({
      id: uuidv4(),
      email: dto.email,
      passwordHash,
      role: dto.role ?? 'patient',
    })

    const saved = await this.userRepository.create(user)

    const payload = { sub: saved.id, email: saved.email, role: saved.role }
    const accessToken = await this.jwtService.signAsync(payload)

    return {
      accessToken,
      expiresIn: 900, // 15 minutes
      tokenType: 'Bearer',
    }
  }
}
