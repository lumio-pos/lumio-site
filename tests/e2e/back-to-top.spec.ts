import type { Page } from '@playwright/test'
import { expect, open, pressTab, readScrollY, scrollTo, test } from './support'

/** Also found while it is hidden, unlike a locator by role. */
const button = (page: Page) => page.locator('footer button')

test('shows at the end of the page only', async ({ page }) => {
  await open(page, '/')
  await expect(button(page)).toBeHidden()
  await scrollTo(page, 1e6)
  await expect(page.getByRole('button', { name: 'Kembali ke atas' })).toBeInViewport({ ratio: 1 })

  // The final call to action stays free: the button lies on the footer from its first moment.
  const top = await page.evaluate(() => document.querySelector('footer')!.getBoundingClientRect().top + window.scrollY - window.innerHeight)
  await scrollTo(page, top + 100)
  await expect(button(page)).toBeHidden()
  await scrollTo(page, top + 140)
  await expect(button(page)).toBeVisible()
})

test('a click goes to the top', async ({ page }) => {
  await open(page, '/')
  await scrollTo(page, 1e6)
  await button(page).click()
  await expect.poll(() => readScrollY(page)).toBe(0)
  await expect(button(page)).toBeHidden()
})

test('the keyboard continues in the header', async ({ page }) => {
  await open(page, '/')
  await scrollTo(page, 1e6)
  await expect(button(page)).toBeVisible()
  await button(page).focus()
  await page.keyboard.press('Enter')
  await expect.poll(() => readScrollY(page)).toBe(0)
  await expect(page.locator('header a').first()).toBeFocused()
  await pressTab(page)
  expect(await page.evaluate(() => document.activeElement?.closest('header') !== null)).toBe(true)
})

test('is not on the other pages', async ({ page }) => {
  await open(page, '/syarat-layanan')
  await expect(page.locator('footer')).toBeVisible()
  await expect(button(page)).toHaveCount(0)
})
