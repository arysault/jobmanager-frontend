import createClient from 'openapi-fetch'
import type { components, paths } from '@/types/api'

export type ErrorResponse = components['schemas']['ErrorResponse']

/**
 * Same-origin base URL: /api goes through the Vite proxy in dev and nginx in production.
 * The origin is resolved explicitly because Node's Request (jsdom tests) rejects relative URLs;
 * in a browser this is equivalent to a relative baseUrl.
 */
export const apiClient = createClient<paths>({
  baseUrl: globalThis.location?.origin ?? '',
  // Resolve fetch lazily so test interceptors (MSW) installed after import are honored.
  fetch: (request) => globalThis.fetch(request),
})

export class ApiError extends Error {
  readonly status: number
  readonly code: string

  constructor(status: number, code: string, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

function isErrorResponse(value: unknown): value is ErrorResponse {
  if (typeof value !== 'object' || value === null || !('error' in value)) return false
  const { error } = value
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    'message' in error &&
    typeof error.code === 'string' &&
    typeof error.message === 'string'
  )
}

/** Normalizes an openapi-fetch error payload (ErrorResponse or anything else) into an ApiError. */
export function toApiError(error: unknown, status: number): ApiError {
  if (isErrorResponse(error)) {
    return new ApiError(status, error.error.code, error.error.message)
  }
  return new ApiError(status, 'unknown_error', `Request failed with status ${status}`)
}

/** Unwraps an openapi-fetch result: returns data or throws an ApiError. */
export function unwrap<T>(result: { data?: T; error?: unknown; response: Response }): T {
  if (result.data === undefined) {
    throw toApiError(result.error, result.response.status)
  }
  return result.data
}
