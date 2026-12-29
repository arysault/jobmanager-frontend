import { http, HttpResponse } from 'msw'
import type { components } from '@/types/api'

type HealthRead = components['schemas']['HealthRead']
type ErrorResponse = components['schemas']['ErrorResponse']

export const healthFixture: HealthRead = { status: 'ok', database: 'ok', version: '0.1.0' }

export const healthErrorFixture: ErrorResponse = {
  error: { code: 'service_unavailable', message: 'Database is unavailable' },
}

export const handlers = [http.get('*/api/v1/health', () => HttpResponse.json(healthFixture))]
