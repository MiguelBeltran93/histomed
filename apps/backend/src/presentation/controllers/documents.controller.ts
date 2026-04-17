import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Query,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Body,
  Request,
} from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import { ApiBearerAuth, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger'
import { JwtAuthGuard } from '../guards/jwt-auth.guard'
import { UploadDocumentUseCase } from '../../application/documents/use-cases/upload-document.use-case'
import type { DocumentCategory } from '@histomed/shared'

@ApiTags('documents')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('documents')
export class DocumentsController {
  constructor(private readonly uploadDocumentUseCase: UploadDocumentUseCase) {}

  @Post('upload')
  @ApiOperation({ summary: 'Upload a medical document' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @Request() req: any,
    @UploadedFile() file: Express.Multer.File,
    @Body()
    body: {
      title: string
      category: DocumentCategory
      description?: string
      issuerName?: string
      issuerEntity?: string
      tags?: string
    }
  ) {
    const result = await this.uploadDocumentUseCase.execute({
      userId: req.user.sub,
      title: body.title,
      category: body.category,
      fileBuffer: file.buffer,
      mimeType: file.mimetype,
      originalName: file.originalname,
      description: body.description,
      issuerName: body.issuerName,
      issuerEntity: body.issuerEntity,
      tags: body.tags ? JSON.parse(body.tags) : undefined,
    })
    return result.document
  }

  @Get()
  @ApiOperation({ summary: 'List documents for the current user' })
  async findAll(
    @Request() req: any,
    @Query('category') category?: DocumentCategory
  ) {
    // TODO: inject and use FindDocumentsUseCase
    return { userId: req.user.sub, category }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a document by ID' })
  async findOne(@Param('id') id: string) {
    return { id }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a document' })
  async remove(@Param('id') id: string) {
    return { id }
  }
}
