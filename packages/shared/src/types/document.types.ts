export type DocumentCategory =
  | 'exam'
  | 'consultation'
  | 'prescription'
  | 'vaccine'
  | 'imaging'

export interface DocumentCategoryMeta {
  label: string
  color: string
}

export const DOCUMENT_CATEGORIES: Record<DocumentCategory, DocumentCategoryMeta> = {
  exam: { label: 'Examen', color: '#3B82F6' },
  consultation: { label: 'Consulta', color: '#10B981' },
  prescription: { label: 'Receta', color: '#8B5CF6' },
  vaccine: { label: 'Vacuna', color: '#F59E0B' },
  imaging: { label: 'Imagen', color: '#EF4444' },
}
