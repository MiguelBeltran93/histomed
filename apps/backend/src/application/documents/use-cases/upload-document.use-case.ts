import { Inject, Injectable } from '@nestjs/common'
import { v4 as uuidv4 } from 'uuid'
import { IDocumentRepository, DOCUMENT_REPOSITORY } from '../../../domain/repositories/document.repository.interface'
import { DocumentEntity } from '../../../domain/entities/document.entity'
import type { DocumentCategory } from '@histomed/shared'

export interface UploadDocumentInput {
  userId: string
  title: string
  category: DocumentCategory
  fileBuffer: Buffer
  mimeType: string
  originalName: string
  description?: string
  documentDate?: Date
  issuerName?: string
  issuerEntity?: string
  tags?: string[]
}

export interface UploadDocumentOutput {
  document: DocumentEntity
}

@Injectable()
export class UploadDocumentUseCase {
  constructor(
    @Inject(DOCUMENT_REPOSITORY)
    private readonly documentRepository: IDocumentRepository
  ) {}

  async execute(input: UploadDocumentInput): Promise<UploadDocumentOutput> {
    // In a real implementation, the file would be uploaded to Supabase Storage
    // and the fileUrl/fileKey would be obtained from the storage service
    const fileKey = `${input.userId}/${uuidv4()}/${input.originalName}`
    const fileUrl = `https://placeholder.supabase.co/storage/v1/object/public/histomed-documents/${fileKey}`

    const document = DocumentEntity.create({
      id: uuidv4(),
      userId: input.userId,
      title: input.title,
      category: input.category,
      fileUrl,
      fileKey,
      mimeType: input.mimeType,
      sizeBytes: BigInt(input.fileBuffer.length),
      description: input.description,
      documentDate: input.documentDate,
      issuerName: input.issuerName,
      issuerEntity: input.issuerEntity,
      tags: input.tags,
    })

    const saved = await this.documentRepository.create(document)

    return { document: saved }
  }
}
