import { Controller, Get, Patch, Body, UseGuards, Request } from '@nestjs/common'
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger'
import { JwtAuthGuard } from '../guards/jwt-auth.guard'
import { GetProfileUseCase } from '../../application/users/use-cases/get-profile.use-case'
import { UpdateProfileDto } from '../../application/users/dtos/update-profile.dto'

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly getProfileUseCase: GetProfileUseCase) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current user profile' })
  async getMe(@Request() req: { user: { sub: string } }) {
    return this.getProfileUseCase.execute(req.user.sub)
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update current user profile' })
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async updateMe(@Request() req: { user: { sub: string } }, @Body() _dto: UpdateProfileDto) {
    // TODO: implement UpdateProfileUseCase
    return { message: 'Not implemented' }
  }
}
