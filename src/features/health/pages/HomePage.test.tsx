import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { healthErrorFixture, healthFixture } from '@/test/handlers'
import { server } from '@/test/server'
import { renderWithProviders } from '@/test/test-utils'
import HomePage from './HomePage'

describe('HomePage', () => {
  it('shows loading then the health status', async () => {
    renderWithProviders(<HomePage />)
    expect(screen.getByRole('status')).toHaveTextContent(/checking/i)
    expect(await screen.findByText('API status')).toBeInTheDocument()
    expect(screen.getByText(healthFixture.version)).toBeInTheDocument()
    expect(screen.getByText('Database')).toBeInTheDocument()
  })

  it('shows an error and recovers on retry', async () => {
    server.use(
      http.get('*/api/v1/health', () => HttpResponse.json(healthErrorFixture, { status: 503 })),
    )
    renderWithProviders(<HomePage />)
    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('Database is unavailable')

    server.resetHandlers()
    await userEvent.click(screen.getByRole('button', { name: /retry/i }))
    expect(await screen.findByText('API status')).toBeInTheDocument()
  })

  it('shows the generic message for a non-JSON 500', async () => {
    server.use(http.get('*/api/v1/health', () => new HttpResponse('oops', { status: 500 })))
    renderWithProviders(<HomePage />)
    expect(await screen.findByRole('alert')).toHaveTextContent('Request failed with status 500')
  })

  it('requests /api/v1/health', async () => {
    let path = ''
    server.use(
      http.get('*/api/v1/health', ({ request }) => {
        path = new URL(request.url).pathname
        return HttpResponse.json(healthFixture)
      }),
    )
    renderWithProviders(<HomePage />)
    expect(await screen.findByText('API status')).toBeInTheDocument()
    expect(path).toBe('/api/v1/health')
  })
})
