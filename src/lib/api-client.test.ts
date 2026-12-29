import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from '@/test/server'
import { apiClient, ApiError, toApiError, unwrap } from './api-client'

describe('toApiError', () => {
  it('maps an ErrorResponse body', () => {
    const err = toApiError({ error: { code: 'not_found', message: 'Nope' } }, 404)
    expect(err).toBeInstanceOf(ApiError)
    expect(err).toMatchObject({ status: 404, code: 'not_found', message: 'Nope', name: 'ApiError' })
  })

  it.each([undefined, null, 'boom', {}, { error: 'x' }, { error: { code: 1, message: 'm' } }])(
    'falls back for unexpected payload %j',
    (payload) => {
      expect(toApiError(payload, 502)).toMatchObject({
        status: 502,
        code: 'unknown_error',
        message: 'Request failed with status 502',
      })
    },
  )
})

describe('unwrap', () => {
  it('returns data', () => {
    expect(unwrap({ data: { a: 1 }, response: new Response() })).toEqual({ a: 1 })
  })

  it('throws ApiError from the error payload', () => {
    const response = new Response(null, { status: 422 })
    expect(() =>
      unwrap({ error: { error: { code: 'validation_error', message: 'Bad' } }, response }),
    ).toThrowError(expect.objectContaining({ status: 422, code: 'validation_error' }))
  })
})

describe('apiClient', () => {
  it('maps an ErrorResponse 503 end to end', async () => {
    server.use(
      http.get('*/api/v1/health', () =>
        HttpResponse.json(
          { error: { code: 'service_unavailable', message: 'down' } },
          { status: 503 },
        ),
      ),
    )
    const result = await apiClient.GET('/api/v1/health')
    expect(() => unwrap(result)).toThrowError(
      expect.objectContaining({ status: 503, code: 'service_unavailable', message: 'down' }),
    )
  })

  it('handles a 500 with a non-JSON body', async () => {
    server.use(
      http.get('*/api/v1/health', () => new HttpResponse('<html>oops</html>', { status: 500 })),
    )
    const result = await apiClient.GET('/api/v1/health')
    expect(() => unwrap(result)).toThrowError(
      expect.objectContaining({ status: 500, code: 'unknown_error' }),
    )
  })

  it('handles a 500 with an empty body', async () => {
    server.use(http.get('*/api/v1/health', () => new HttpResponse(null, { status: 500 })))
    const result = await apiClient.GET('/api/v1/health')
    expect(() => unwrap(result)).toThrowError(expect.objectContaining({ status: 500 }))
  })

  it('rejects on network errors', async () => {
    server.use(http.get('*/api/v1/health', () => HttpResponse.error()))
    await expect(apiClient.GET('/api/v1/health')).rejects.toThrow()
  })
})
