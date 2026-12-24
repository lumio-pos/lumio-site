import type { Page } from '@playwright/test'
import { expect, landingTitle, open, test } from './support'

test.use({ expectProblems: true })

const home = (page: Page) => page.getByRole('link', { name: 'Kembali ke beranda' })
const landingHeading = (page: Page) => page.getByRole('heading', { level: 1, name: /^Toko ramai/ })
const errorHeading = (page: Page) => page.getByRole('heading', { level: 1, name: 'Halaman ini gagal dibuka.' })

test('an open page still leads to the others when the connection is lost', async ({ page, context }) => {
  await open(page, '/syarat-layanan')
  await context.setOffline(true)
  await home(page).click()
  await expect(page).toHaveTitle(landingTitle)
  await expect(landingHeading(page)).toBeVisible()
})

test('the landing page stays complete when its script does not arrive', async ({ page }) => {
  await page.route(/\/assets\/.*\.js$/, (route) => route.abort())
  await page.goto('/')
  await expect(landingHeading(page)).toBeVisible()
  await expect(page.getByRole('heading', { level: 2 }).last()).toBeVisible()
  await expect(errorHeading(page)).toHaveCount(0)
})

test('when a page breaks, it says so, and its button recovers', async ({ page }) => {
  await open(page, '/syarat-layanan')
  // Only the landing page watches what is in view.
  await page.evaluate(() => {
    window.IntersectionObserver = class {
      constructor() {
        throw new Error('Broken for this test')
      }
    } as unknown as typeof IntersectionObserver
  })
  await home(page).click()
  await expect(errorHeading(page)).toBeVisible()

  await page.getByRole('button', { name: 'Coba lagi' }).click()
  await expect(page).toHaveTitle(landingTitle)
  await expect(landingHeading(page)).toBeVisible()
  await expect(errorHeading(page)).toHaveCount(0)
})

test('images that fail to load do not move the layout', async ({ page }) => {
  const height = () => page.evaluate(() => document.documentElement.scrollHeight)
  await open(page, '/')
  const expected = await height()
  await page.route(/\/assets\/.*\.(svg|avif|webp)$/, (route) => route.abort())
  await open(page, '/')
  expect(await height()).toBe(expected)
})
