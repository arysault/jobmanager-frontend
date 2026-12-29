import { describe, expect, it } from 'vitest'
import { queryKeys } from './query-keys'

describe('queryKeys', () => {
  it('builds hierarchical health keys', () => {
    expect(queryKeys.health.all).toEqual(['health'])
    expect(queryKeys.health.detail()).toEqual(['health', 'detail'])
  })
})
