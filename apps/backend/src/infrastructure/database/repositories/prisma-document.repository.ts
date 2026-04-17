import { Injectable } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'
import { DocumentEntity } from '../../../domain/entities/document.entity'
import { IDocumentRepository, DocumentFilters } from '../../../domain/repositories/document.repository.interface'

@Injectable()
export class PrismaDocumentRepository implements IDocumentRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<DocumentEntity | null> {
    const doc = await this.prisma.document.findUnique({ where: { id } })
    return doc ? this.toEntity(doc) : null
  }

  async findByUserId(userId: string, filters?: DocumentFilters): Promise<DocumentEntity[]> {
    const docs = await this.prisma.document.findMany({
      where: {
        userId,
        ...(filters?.category && { category: filters.category }),
        ...(filters?.tags?.length && { tags: { hasSome: filters.tags } }),
        ...(filters?.fromDate || filters?.toDate
          ? {
              documentDate: {
                ...(filters.fromDate && { gte: filters.fromDate }),
                ...(filters.toDate && { lte: filters.toDate }),
              },
            }
          : {}),
      },
      orderBy: { createdAt: 'desc' },
    })
    return docs.map((d) => this.toEntity(d))
  }

  async create(document: DocumentEntity): Promise<DocumentEntity> {
    const created = await this.prisma.document.create({
      data: {
        id: document.id,
        userId: document.userId,
        title: document.title,
        description: document.description,
        category: document.category,
        fileUrl: document.fileUrl,
        fileKey: document.fileKey,
        mimeType: document.mimeType,
        sizeBytes: document.sizeBytes,
        isEncrypted: document.isEncrypted,
        tags: document.tags,
        documentDate: document.documentDate,
        issuerName: document.issuerName,
        issuerEntity: document.issuerEntity,
      },
    })
    return this.toEntity(created)
  }

  async update(id: string, data: Partial<DocumentEntity>): Promise<DocumentEntity> {
    const updated = await this.prisma.document.update({
      where: { id },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.tags && { tags: data.tags }),
        ...(data.documentDate !== undefined && { documentDate: data.documentDate }),
      },
    })
    return this.toEntity(updated)
  }

  async delete(id: string): Promise<void> {
    await this.prisma.document.delete({ where: { id } })
  }

  async countByUserId(userId: string): Promise<number> {
    return this.prisma.document.count({ where: { userId } })
  }

  private toEntity(doc: {
    id: string
    userId: string
    title: string
    description: string | null
    category: string
    fileUrl: string
    fileKey: string
    mimeType: string
    sizeBytes: bigint
    isEncrypted: boolean
    tags: string[]
    documentDate: Date | null
    issuerName: string | null
    issuerEntity: string | null
    createdAt: Date
    updatedAt: Date
  }): DocumentEntity {
    return new DocumentEntity(
      doc.id,
      doc.userId,
      doc.title,
      doc.category as DocumentEntity['category'],
      doc.fileUrl,
      doc.fileKey,
      doc.mimeType,
      doc.sizeBytes,
      doc.isEncrypted,
      doc.tags,
      doc.description,
      doc.documentDate,
      doc.issuerName,
      doc.issuerEntity,
      doc.createdAt,
      doc.updatedAt
    )
  }
}
