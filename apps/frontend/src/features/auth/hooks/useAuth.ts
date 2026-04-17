import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import apiClient from '../../../shared/lib/api-client'
import { useAuthStore } from '../store/auth.store'

interface LoginCredentials {
  email: string
  password: string
}

interface RegisterCredentials {
  email: string
  password: string
  firstName: string
  lastName: string
}

interface AuthResponse {
  accessToken: string
  user: {
    id: string
    email: string
    role: string
  }
}

export function useAuth() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const { setAccessToken, setUser, logout: storeLogout } = useAuthStore()

  const login = useCallback(
    async ({ email, password }: LoginCredentials) => {
      setIsLoading(true)
      setError(null)
      try {
        const { data } = await apiClient.post<AuthResponse>('/auth/login', {
          email,
          password,
        })
        setAccessToken(data.accessToken)
        setUser(data.user)
        navigate('/')
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : 'Error al iniciar sesión'
        setError(message)
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [navigate, setAccessToken, setUser]
  )

  const register = useCallback(
    async ({ email, password, firstName, lastName }: RegisterCredentials) => {
      setIsLoading(true)
      setError(null)
      try {
        const { data } = await apiClient.post<AuthResponse>('/auth/register', {
          email,
          password,
          firstName,
          lastName,
        })
        setAccessToken(data.accessToken)
        setUser(data.user)
        navigate('/')
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : 'Error al registrarse'
        setError(message)
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [navigate, setAccessToken, setUser]
  )

  const logout = useCallback(() => {
    storeLogout()
    navigate('/login')
  }, [navigate, storeLogout])

  return { login, register, logout, isLoading, error }
}
