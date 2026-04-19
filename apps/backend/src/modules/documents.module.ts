import { Module } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'
import { DocumentsController } from '../presentation/controllers/documents.controller'
import { UploadDocumentUseCase } from '../application/documents/use-cases/upload-document.use-case'
import { GetDocumentsUseCase } from '../application/documents/use-cases/get-documents.use-case'
import { DOCUMENT_REPOSITORY } from '../domain/repositories/document.repository.interface'
import { PrismaDocumentRepository } from '../infrastructure/database/repositories/prisma-document.repository'
import { SupabaseStorageService } from '../infrastructure/storage/supabase-storage.service'
import { UsersModule } from './users.module'

@Module({
  imports: [UsersModule],
  controllers: [DocumentsController],
  providers: [
    UploadDocumentUseCase,
    GetDocumentsUseCase,
    SupabaseStorageService,
    {
      provide: PrismaClient,
      useFactory: () => new PrismaClient(),
    },
    {
      provide: DOCUMENT_REPOSITORY,
      useClass: PrismaDocumentRepository,
    },
  ],
})
export class DocumentsModule {}
