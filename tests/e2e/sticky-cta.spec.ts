import type { Page } from '@playwright/test'
import { clickInPlace, expect, expectAt, landingTitle, open, scrollTo, statusPages, test } from './support'

/** Also found while it is hidden, unlike a locator by role. */
const button = (page: Page) => page.locator('[data-visible] a')

test('shows between the hero and the final call to action only', async ({ page }) => {
  await open(page, '/')
  await expect(button(page)).toBeHidden()

  await scrollTo(page, 3000)
  await expect(button(page)).toBeInViewport({ ratio: 1 })

  await clickInPlace(page, 'Harga')
  await expectAt(page, 'harga')
  await expect(button(page)).toBeHidden()

  await scrollTo(page, 1e6)
  await expect(button(page)).toBeHidden()

  await scrollTo(page, 3000)
  await expect(button(page)).toBeInViewport({ ratio: 1 })
})

test('shows at once on a direct visit to a section', async ({ page }) => {
  await open(page, '/#cara-mulai')
  await expect(button(page)).toBeInViewport({ ratio: 1 })
})

test('follows a resize across 54rem and a rotation', async ({ page }) => {
  await open(page, '/')
  await scrollTo(page, 3000)
  await expect(button(page)).toBeVisible()
  await page.setViewportSize({ width: 864, height: 700 })
  await expect(button(page)).toBeHidden()
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(button(page)).toBeInViewport({ ratio: 1 })
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(button(page)).toBeInViewport({ ratio: 1 })
})

test('goes away on another page and comes back with the page', async ({ page }) => {
  await open(page, '/')
  await scrollTo(page, 3000)
  await clickInPlace(page, 'Syarat layanan')
  await expect(page).toHaveTitle(statusPages.find((entry) => entry.path === '/syarat-layanan')!.title)
  await expect(button(page)).toHaveCount(0)
  await page.goBack()
  await expect(page).toHaveTitle(landingTitle)
  await expect(button(page)).toBeInViewport({ ratio: 1 })
})

test('never covers the element with keyboard focus', async ({ page }) => {
  await open(page, '/#sehari-di-toko')
  await expect(button(page)).toBeInViewport({ ratio: 1 })
  const target = page.locator('#cara-mulai').getByRole('link').first()
  for (let presses = 0; presses < 5; presses++) {
    await page.keyboard.press('Tab')
    if (await target.evaluate((link) => link === document.activeElement)) break
  }
  await expect(target).toBeFocused()
  const gap = async () => (await button(page).boundingBox())!.y - (await target.boundingBox().then((box) => box!.y + box!.height))
  await expect.poll(gap).toBeGreaterThan(0)
})
