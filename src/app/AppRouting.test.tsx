import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RouterProvider } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { ThemeProvider } from '@/app/theme/ThemeProvider'
import { createAppRouter } from './router'

function renderApp(path: string) {
  window.history.pushState({}, '', path)
  const router = createAppRouter()
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(
    <ThemeProvider>
      <QueryClientProvider client={client}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ThemeProvider>,
  )
  return router
}

afterEach(() => window.history.pushState({}, '', '/'))

describe('app routing and layout', () => {
  it('renders NotFound for unknown routes inside the layout', async () => {
    renderApp('/does-not-exist')
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('link', { name: 'Back to home' }))
    expect(await screen.findByText('API status')).toBeInTheDocument()
  })

  it('has a skip link targeting the focusable main landmark', async () => {
    renderApp('/')
    const skip = screen.getByRole('link', { name: 'Skip to content' })
    expect(skip).toHaveAttribute('href', '#main-content')
    const main = screen.getByRole('main')
    expect(main).toHaveAttribute('id', 'main-content')
    expect(main).toHaveAttribute('tabindex', '-1')
    await screen.findByText('API status')
  })

  it('exposes a Main nav with aria-current on Home and inert coming-soon items', async () => {
    renderApp('/')
    await screen.findByText('API status')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const home = within(nav).getByRole('link', { name: 'Home' })
    expect(home).toHaveAttribute('aria-current', 'page')
    for (const label of ['Applications', 'Board', 'Matching']) {
      expect(within(nav).queryByRole('link', { name: new RegExp(label) })).not.toBeInTheDocument()
      const item = within(nav).getByText(label).parentElement
      expect(item).not.toHaveAttribute('aria-disabled')
      expect(item).toHaveTextContent(`${label}(coming soon)`)
    }
  })

  it('does not mark Home current on other routes', async () => {
    renderApp('/nope')
    await screen.findByRole('heading', { name: 'Page not found' })
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
  })

  it('opens the mobile menu and closes it after navigating', async () => {
    renderApp('/nope')
    await screen.findByRole('heading', { name: 'Page not found' })
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    await userEvent.click(within(dialog).getByRole('link', { name: 'Home' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(await screen.findByText('API status')).toBeInTheDocument()
  })
})
