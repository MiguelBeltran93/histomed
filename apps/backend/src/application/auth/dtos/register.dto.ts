import { IsEmail, IsString, MinLength, IsEnum, IsOptional } from 'class-validator'
import type { UserRole } from '@histomed/shared'

export class RegisterDto {
  @IsEmail()
  email: string

  @IsString()
  @MinLength(8)
  password: string

  @IsString()
  @MinLength(2)
  firstName: string

  @IsString()
  @MinLength(2)
  lastName: string

  @IsEnum(['patient', 'doctor'])
  @IsOptional()
  role?: UserRole
}
