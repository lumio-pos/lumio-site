import type { Page } from '@playwright/test'
import { expect, landingTitle, open, test } from './support'

test.use({ expectProblems: true })

/** Answers every script that the first page did not need with "not found", while `isBroken()`. */
async function breakNewScripts(page: Page, isBroken: () => boolean) {
  const known = await page.evaluate(() => performance.getEntriesByType('resource').map((entry) => entry.name))
  await page.route(/\/assets\/.*\.js$/, (route) =>
    isBroken() && !known.includes(route.request().url()) ? route.fulfill({ status: 404, body: '' }) : route.fallback(),
  )
}

const home = (page: Page) => page.getByRole('link', { name: 'Kembali ke beranda' })
const errorHeading = (page: Page) => page.getByRole('heading', { level: 1, name: 'Halaman ini gagal dibuka.' })

test('when a script stays missing, the page says so, and its button recovers', async ({ page }) => {
  await open(page, '/syarat-layanan')
  let broken = true
  await breakNewScripts(page, () => broken)
  await home(page).click()
  await expect(errorHeading(page)).toBeVisible()

  const retry = page.getByRole('button', { name: 'Coba lagi' })
  await retry.click()
  await expect(errorHeading(page)).toBeVisible()

  broken = false
  await retry.click()
  await expect(page).toHaveTitle(landingTitle)
  await expect(page.getByRole('heading', { level: 1, name: /^Toko ramai/ })).toBeVisible()
  await expect(errorHeading(page)).toHaveCount(0)
})

test('when a deploy removed the old script, the page loads again by itself', async ({ page }) => {
  await open(page, '/syarat-layanan')
  let broken = true
  await breakNewScripts(page, () => broken)
  // The reload gets the new HTML, which points to files that exist.
  page.on('request', (request) => {
    if (request.isNavigationRequest()) broken = false
  })
  await home(page).click()
  await expect(page.getByRole('heading', { level: 1, name: /^Toko ramai/ })).toBeVisible()
  await expect(page).toHaveURL('/')
})

test('images that fail to load do not move the layout', async ({ page }) => {
  const height = () => page.evaluate(() => document.documentElement.scrollHeight)
  await open(page, '/')
  const expected = await height()
  await page.route(/\/assets\/.*\.(svg|avif|webp)$/, (route) => route.abort())
  await open(page, '/')
  expect(await height()).toBe(expected)
})
