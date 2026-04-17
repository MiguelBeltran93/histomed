import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '../features/auth/store/auth.store'
import { AuthLayout } from '../layouts/AuthLayout'
import { AppLayout } from '../layouts/AppLayout'
import { LoginPage } from '../pages/auth/LoginPage'
import { RegisterPage } from '../pages/auth/RegisterPage'
import { HomePage } from '../pages/home/HomePage'
import { HistoryPage } from '../pages/history/HistoryPage'
import { DocumentDetailPage } from '../pages/history/DocumentDetailPage'
import { ProfilePage } from '../pages/profile/ProfilePage'

/**
 * Protects a route: redirects to /login if there is no valid access token.
 */
function PrivateRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />
}

export const router = createBrowserRouter([
  // ── Auth routes ──────────────────────────────────────────────
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
    ],
  },

  // ── Protected app routes ─────────────────────────────────────
  {
    element: <PrivateRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <HomePage /> },
          { path: '/history', element: <HistoryPage /> },
          { path: '/history/:id', element: <DocumentDetailPage /> },
          { path: '/profile', element: <ProfilePage /> },
        ],
      },
    ],
  },

  // ── Fallback ─────────────────────────────────────────────────
  { path: '*', element: <Navigate to="/" replace /> },
])
