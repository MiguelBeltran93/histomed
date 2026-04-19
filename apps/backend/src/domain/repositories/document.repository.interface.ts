import type { DocumentCategory } from '@histomed/shared'
import type { DocumentEntity } from '../entities/document.entity'

export interface DocumentFilters {
  category?: DocumentCategory
  tags?: string[]
  fromDate?: Date
  toDate?: Date
}

export interface IDocumentRepository {
  findById(id: string): Promise<DocumentEntity | null>
  findByUserId(userId: string, filters?: DocumentFilters): Promise<DocumentEntity[]>
  create(document: DocumentEntity): Promise<DocumentEntity>
  update(id: string, data: Partial<DocumentEntity>): Promise<DocumentEntity>
  delete(id: string): Promise<void>
  countByUserId(userId: string): Promise<number>
}

export const DOCUMENT_REPOSITORY = Symbol('IDocumentRepository')
