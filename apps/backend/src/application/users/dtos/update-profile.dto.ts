import { IsString, IsOptional, IsDateString, IsArray, MinLength, MaxLength } from 'class-validator'

export class UpdateProfileDto {
  @IsString()
  @IsOptional()
  @MinLength(1)
  @MaxLength(100)
  firstName?: string

  @IsString()
  @IsOptional()
  @MinLength(1)
  @MaxLength(100)
  lastName?: string

  @IsDateString()
  @IsOptional()
  dateOfBirth?: string

  @IsString()
  @IsOptional()
  phone?: string

  @IsString()
  @IsOptional()
  bloodType?: string

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  allergies?: string[]

  @IsString()
  @IsOptional()
  address?: string

  @IsString()
  @IsOptional()
  emergencyContactName?: string

  @IsString()
  @IsOptional()
  emergencyContactPhone?: string
}
