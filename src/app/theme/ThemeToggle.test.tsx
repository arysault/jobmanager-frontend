import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { renderWithProviders } from '@/test/test-utils'
import { ThemeToggle } from './ThemeToggle'

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('cycles light, dark, system and persists the choice', async () => {
    localStorage.setItem('jm-theme', 'light')
    renderWithProviders(<ThemeToggle />)
    expect(document.documentElement).not.toHaveClass('dark')

    await userEvent.click(screen.getByRole('button', { name: /theme: light/i }))
    expect(screen.getByRole('button', { name: /theme: dark/i })).toBeInTheDocument()
    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('jm-theme')).toBe('dark')

    await userEvent.click(screen.getByRole('button', { name: /theme: dark/i }))
    expect(screen.getByRole('button', { name: /theme: system/i })).toBeInTheDocument()
    expect(localStorage.getItem('jm-theme')).toBe('system')
    // matchMedia stub reports no dark preference
    expect(document.documentElement).not.toHaveClass('dark')
  })
})

describe('ThemeProvider preferences', () => {
  const original = window.matchMedia
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('dark')
  })
  afterEach(() => {
    window.matchMedia = original
  })

  function stubDark(matches: boolean) {
    window.matchMedia = ((query: string) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia
  }

  it('follows a dark system preference by default', () => {
    stubDark(true)
    renderWithProviders(<ThemeToggle />)
    expect(screen.getByRole('button', { name: /theme: system/i })).toBeInTheDocument()
    expect(document.documentElement).toHaveClass('dark')
  })

  it('restores a stored dark theme even if the system is light', () => {
    stubDark(false)
    localStorage.setItem('jm-theme', 'dark')
    renderWithProviders(<ThemeToggle />)
    expect(screen.getByRole('button', { name: /theme: dark/i })).toBeInTheDocument()
    expect(document.documentElement).toHaveClass('dark')
  })

  it('a stored light theme overrides a dark system', () => {
    stubDark(true)
    localStorage.setItem('jm-theme', 'light')
    renderWithProviders(<ThemeToggle />)
    expect(document.documentElement).not.toHaveClass('dark')
  })

  it('ignores invalid stored values', () => {
    stubDark(false)
    localStorage.setItem('jm-theme', 'purple')
    renderWithProviders(<ThemeToggle />)
    expect(screen.getByRole('button', { name: /theme: system/i })).toBeInTheDocument()
  })
})
