import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/lib/query-keys'
import { fetchHealth } from '../api/health'

export function useHealth() {
  return useQuery({
    queryKey: queryKeys.health.detail(),
    queryFn: fetchHealth,
  })
}
