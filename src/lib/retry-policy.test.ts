import { describe, expect, it } from 'vitest'
import { ApiError } from './api-client'
import { shouldRetry } from './retry-policy'

describe('shouldRetry', () => {
  it('does not retry 4xx', () => {
    expect(shouldRetry(0, new ApiError(404, 'not_found', 'Nope'))).toBe(false)
  })
  it('retries 5xx and unknown errors once', () => {
    expect(shouldRetry(0, new ApiError(503, 'x', 'y'))).toBe(true)
    expect(shouldRetry(1, new ApiError(503, 'x', 'y'))).toBe(false)
    expect(shouldRetry(0, new TypeError('network'))).toBe(true)
    expect(shouldRetry(1, new TypeError('network'))).toBe(false)
  })
})
