import { Inject, Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { ConfigService } from '@nestjs/config'
import { IUserRepository, USER_REPOSITORY } from '../../../domain/repositories/user.repository.interface'
import type { AuthTokens } from '@histomed/shared'

@Injectable()
export class RefreshTokenUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService
  ) {}

  async execute(refreshToken: string): Promise<AuthTokens> {
    let payload: { sub: string; email: string; role: string }

    try {
      payload = await this.jwtService.verifyAsync(refreshToken, {
        secret: this.configService.get<string>('jwt.refreshSecret'),
      })
    } catch {
      throw new UnauthorizedException('Invalid refresh token')
    }

    const user = await this.userRepository.findById(payload.sub)
    if (!user || !user.canLogin()) {
      throw new UnauthorizedException('User not found or inactive')
    }

    const newPayload = { sub: user.id, email: user.email, role: user.role }
    const accessToken = await this.jwtService.signAsync(newPayload)

    return {
      accessToken,
      expiresIn: 900,
      tokenType: 'Bearer',
    }
  }
}
