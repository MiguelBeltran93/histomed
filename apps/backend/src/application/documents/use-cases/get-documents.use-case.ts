import { Inject, Injectable } from '@nestjs/common'
import { IDocumentRepository, DOCUMENT_REPOSITORY, DocumentFilters } from '../../../domain/repositories/document.repository.interface'
import type { DocumentEntity } from '../../../domain/entities/document.entity'

@Injectable()
export class GetDocumentsUseCase {
  constructor(
    @Inject(DOCUMENT_REPOSITORY)
    private readonly documentRepository: IDocumentRepository
  ) {}

  async execute(userId: string, filters?: DocumentFilters): Promise<DocumentEntity[]> {
    return this.documentRepository.findByUserId(userId, filters)
  }
}
