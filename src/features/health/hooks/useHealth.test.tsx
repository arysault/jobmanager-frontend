import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'
import { ApiError } from '@/lib/api-client'
import { queryKeys } from '@/lib/query-keys'
import { healthErrorFixture, healthFixture } from '@/test/handlers'
import { server } from '@/test/server'
import { useHealth } from './useHealth'

function setup() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  )
  return { client, ...renderHook(() => useHealth(), { wrapper }) }
}

describe('useHealth', () => {
  it('requests /api/v1/health and caches under the health key', async () => {
    const urls: string[] = []
    server.use(
      http.get('*/api/v1/health', ({ request }) => {
        urls.push(new URL(request.url).pathname)
        return HttpResponse.json(healthFixture)
      }),
    )
    const { result, client } = setup()
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(urls).toEqual(['/api/v1/health'])
    expect(result.current.data).toEqual(healthFixture)
    expect(client.getQueryData(queryKeys.health.detail())).toEqual(healthFixture)
  })

  it('exposes an ApiError on failure', async () => {
    server.use(
      http.get('*/api/v1/health', () => HttpResponse.json(healthErrorFixture, { status: 503 })),
    )
    const { result } = setup()
    await waitFor(() => expect(result.current.isError).toBe(true))
    expect(result.current.error).toBeInstanceOf(ApiError)
    expect(result.current.error).toMatchObject({ status: 503, code: 'service_unavailable' })
  })

  it('refetches when the health key is invalidated', async () => {
    let calls = 0
    server.use(
      http.get('*/api/v1/health', () => {
        calls += 1
        return HttpResponse.json(healthFixture)
      }),
    )
    const { result, client } = setup()
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    await client.invalidateQueries({ queryKey: queryKeys.health.all })
    await waitFor(() => expect(calls).toBe(2))
  })
})
