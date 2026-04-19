import { useAuthStore } from '../../features/auth/store/auth.store'
import { Button } from '../../shared/components/ui/Button'
import { useAuth } from '../../features/auth/hooks/useAuth'

export function ProfilePage() {
  const user = useAuthStore((s) => s.user)
  const { logout } = useAuth()

  return (
    <div className="mx-auto max-w-md px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Mi perfil</h1>

      <div className="mb-4 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xl font-bold">
            {user?.email?.[0]?.toUpperCase() ?? '?'}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{user?.email ?? '—'}</p>
            <p className="text-sm text-gray-500 capitalize">{user?.role ?? 'usuario'}</p>
          </div>
        </div>
      </div>

      <Button variant="destructive" className="w-full" onClick={logout}>
        Cerrar sesión
      </Button>
    </div>
  )
}
