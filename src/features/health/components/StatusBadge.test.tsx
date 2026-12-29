import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { StatusBadge } from './StatusBadge'

describe('StatusBadge', () => {
  it.each([
    ['ok', 'text-success'],
    ['OK', 'text-success'],
    ['degraded', 'text-warning'],
    ['error', 'text-destructive'],
    ['anything-else', 'text-destructive'],
  ])('renders %s with %s', (value, cls) => {
    render(<StatusBadge value={value} />)
    expect(screen.getByText(value)).toHaveClass(cls)
  })
})
