import { Outlet } from 'react-router-dom'
import { BottomNav } from '../shared/components/layout/BottomNav'

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
