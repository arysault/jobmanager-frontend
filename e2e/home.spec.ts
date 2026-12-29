import { expect, test } from '@playwright/test'

test('home page shows the API health status', async ({ page }) => {
  await page.route('**/api/v1/health', (route) =>
    route.fulfill({ json: { status: 'ok', database: 'ok', version: '9.9.9' } }),
  )
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Jobs Manager' })).toBeVisible()
  await expect(page.getByText('API status')).toBeVisible()
  await expect(page.getByText('9.9.9')).toBeVisible()
})

test('home page shows the error state and recovers on retry', async ({ page }) => {
  let fail = true
  await page.route('**/api/v1/health', (route) =>
    fail
      ? route.fulfill({
          status: 503,
          json: { error: { code: 'service_unavailable', message: 'Database is unavailable' } },
        })
      : route.fulfill({ json: { status: 'ok', database: 'ok', version: '9.9.9' } }),
  )
  await page.goto('/')
  await expect(page.getByRole('alert')).toContainText('Database is unavailable')
  fail = false
  await page.getByRole('button', { name: 'Retry' }).click()
  await expect(page.getByText('9.9.9')).toBeVisible()
})
