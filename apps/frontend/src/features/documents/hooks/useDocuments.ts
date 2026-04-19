import { useQuery } from '@tanstack/react-query'
import apiClient from '@/shared/lib/api-client'

interface Document {
  id: string
  title: string
  category: string
  fileUrl: string
  documentDate?: string
  issuerName?: string
}

async function fetchDocuments(): Promise<Document[]> {
  const { data } = await apiClient.get<Document[]>('/documents')
  return data
}

export function useDocuments() {
  return useQuery({ queryKey: ['documents'], queryFn: fetchDocuments })
}
