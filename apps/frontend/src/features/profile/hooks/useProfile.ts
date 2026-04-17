import { useQuery } from '@tanstack/react-query'
import apiClient from '../../../shared/lib/api-client'
import type { User } from '@histomed/shared'

async function fetchProfile(): Promise<User> {
  const { data } = await apiClient.get<User>('/users/me')
  return data
}

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: fetchProfile,
    staleTime: 5 * 60 * 1000,
  })
}
