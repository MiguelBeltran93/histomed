import { Link } from 'react-router-dom'

export function HistoryPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-6">
      <h1 className="mb-4 text-2xl font-bold text-gray-900">Historial médico</h1>
      <div className="flex flex-col items-center justify-center rounded-2xl bg-white py-16 shadow-sm">
        <p className="text-sm text-gray-500">No hay registros disponibles</p>
        <Link to="/" className="mt-4 text-sm font-medium text-blue-600 hover:underline">
          Volver al inicio
        </Link>
      </div>
    </div>
  )
}
