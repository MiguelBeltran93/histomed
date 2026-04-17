import { Module } from '@nestjs/common'
import { DocumentsController } from '../presentation/controllers/documents.controller'
import { UploadDocumentUseCase } from '../application/documents/use-cases/upload-document.use-case'
import { DOCUMENT_REPOSITORY } from '../domain/repositories/document.repository.interface'

@Module({
  controllers: [DocumentsController],
  providers: [
    UploadDocumentUseCase,
    {
      provide: DOCUMENT_REPOSITORY,
      // TODO: provide PrismaDocumentRepository
      useValue: {},
    },
  ],
})
export class DocumentsModule {}
