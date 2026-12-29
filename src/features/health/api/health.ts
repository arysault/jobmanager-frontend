import { apiClient, unwrap } from '@/lib/api-client'
import type { components } from '@/types/api'

export type HealthRead = components['schemas']['HealthRead']

export async function fetchHealth(): Promise<HealthRead> {
  return unwrap(await apiClient.GET('/api/v1/health'))
}
