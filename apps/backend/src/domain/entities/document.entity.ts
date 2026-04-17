import type { DocumentCategory } from '@histomed/shared'

export class DocumentEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly title: string,
    public readonly category: DocumentCategory,
    public readonly fileUrl: string,
    public readonly fileKey: string,
    public readonly mimeType: string,
    public readonly sizeBytes: bigint,
    public readonly isEncrypted: boolean,
    public readonly tags: string[],
    public readonly description: string | null,
    public readonly documentDate: Date | null,
    public readonly issuerName: string | null,
    public readonly issuerEntity: string | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

  static create(props: {
    id: string
    userId: string
    title: string
    category: DocumentCategory
    fileUrl: string
    fileKey: string
    mimeType: string
    sizeBytes: bigint
    description?: string | null
    tags?: string[]
    documentDate?: Date | null
    issuerName?: string | null
    issuerEntity?: string | null
  }): DocumentEntity {
    return new DocumentEntity(
      props.id,
      props.userId,
      props.title,
      props.category,
      props.fileUrl,
      props.fileKey,
      props.mimeType,
      props.sizeBytes,
      true,
      props.tags ?? [],
      props.description ?? null,
      props.documentDate ?? null,
      props.issuerName ?? null,
      props.issuerEntity ?? null,
      new Date(),
      new Date()
    )
  }

  get fileSizeMB(): number {
    return Number(this.sizeBytes) / (1024 * 1024)
  }
}
