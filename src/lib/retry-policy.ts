import { ApiError } from './api-client'

/** Never retry client errors (4xx); retry anything else at most once. */
export function shouldRetry(failureCount: number, error: unknown): boolean {
  if (error instanceof ApiError && error.status < 500) return false
  return failureCount < 1
}
