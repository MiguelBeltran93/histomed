import type { ReactNode } from 'react'
import { BottomNav } from './BottomNav'

interface AppShellProps {
  children: ReactNode
  title?: string
}

export function AppShell({ children, title }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {title && (
        <header className="sticky top-0 z-10 bg-white px-4 py-3 shadow-sm">
          <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
        </header>
      )}
      <main className="flex-1 overflow-y-auto px-4 pb-20 pt-4">{children}</main>
      <BottomNav />
    </div>
  )
}
