import { IsString, IsEnum, IsOptional, IsArray, IsDateString, MinLength, MaxLength } from 'class-validator'
import type { DocumentCategory } from '@histomed/shared'

export class UploadDocumentDto {
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  title: string

  @IsEnum(['exam', 'consultation', 'prescription', 'vaccine', 'imaging'])
  category: DocumentCategory

  @IsString()
  @IsOptional()
  @MaxLength(1000)
  description?: string

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[]

  @IsDateString()
  @IsOptional()
  documentDate?: string

  @IsString()
  @IsOptional()
  issuerName?: string

  @IsString()
  @IsOptional()
  issuerEntity?: string
}
