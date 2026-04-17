import { useParams, Link } from 'react-router-dom'

export function DocumentDetailPage() {
  const { id } = useParams<{ id: string }>()

  return (
    <div className="mx-auto max-w-md px-4 py-6">
      <Link to="/history" className="mb-4 inline-flex items-center gap-1 text-sm text-blue-600">
        ← Volver al historial
      </Link>
      <h1 className="mt-2 text-xl font-bold text-gray-900">Documento #{id}</h1>
      <div className="mt-4 rounded-2xl bg-white p-6 shadow-sm">
        <p className="text-sm text-gray-500">Cargando detalle del documento…</p>
      </div>
    </div>
  )
}
