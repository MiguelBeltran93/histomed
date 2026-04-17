import apiClient from '../../../shared/lib/api-client'
import type { DocumentCategory } from '@histomed/shared'

export interface Document {
  id: string
  userId: string
  title: string
  category: DocumentCategory
  fileUrl: string
  mimeType: string
  sizeBytes: number
  description: string | null
  tags: string[]
  documentDate: string | null
  issuerName: string | null
  createdAt: string
}

export interface UploadDocumentPayload {
  file: File
  title: string
  category: DocumentCategory
  description?: string
  tags?: string[]
  documentDate?: string
  issuerName?: string
  issuerEntity?: string
}

export const documentsService = {
  async getDocuments(filters?: { category?: DocumentCategory }): Promise<Document[]> {
    const { data } = await apiClient.get<Document[]>('/documents', { params: filters })
    return data
  },

  async getDocument(id: string): Promise<Document> {
    const { data } = await apiClient.get<Document>(`/documents/${id}`)
    return data
  },

  async upload(payload: UploadDocumentPayload): Promise<Document> {
    const form = new FormData()
    form.append('file', payload.file)
    form.append('title', payload.title)
    form.append('category', payload.category)
    if (payload.description) form.append('description', payload.description)
    if (payload.tags) form.append('tags', JSON.stringify(payload.tags))
    if (payload.documentDate) form.append('documentDate', payload.documentDate)
    if (payload.issuerName) form.append('issuerName', payload.issuerName)
    if (payload.issuerEntity) form.append('issuerEntity', payload.issuerEntity)

    const { data } = await apiClient.post<Document>('/documents', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  },

  async deleteDocument(id: string): Promise<void> {
    await apiClient.delete(`/documents/${id}`)
  },
}
