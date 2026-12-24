import type { Page } from '@playwright/test'
import { expect, open, test } from './support'

const carousel = (page: Page) => page.getByRole('group', { name: /^Begini rasanya sehari/ })
const card = (page: Page, index: number) => page.locator('#sehari-di-toko li').nth(index)

/** Distance from the left edge of the screen. 16 is the gutter, where a card snaps. */
const left = async (page: Page, index: number) => Math.round((await card(page, index).boundingBox())!.x)

test.beforeEach(async ({ page }) => {
  await open(page, '/')
  await card(page, 0).scrollIntoViewIfNeeded()
})

test('a swipe moves to the next card, and the page does not move sideways', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'only Chromium can make a real swipe')
  const box = (await card(page, 0).boundingBox())!
  const client = await page.context().newCDPSession(page)
  const from = { x: Math.round(box.x + 250), y: Math.round(box.y + 60) }
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] })
  for (let moved = 20; moved <= 220; moved += 20) {
    await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from.x - moved, y: from.y }] })
  }
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await expect.poll(() => left(page, 1)).toBe(16)
  expect(await page.evaluate(() => window.scrollX)).toBe(0)
})

test('arrow keys move one card at a time, up to the end of the last one', async ({ page }) => {
  await carousel(page).focus()
  for (const index of [1, 2]) {
    await page.keyboard.press('ArrowRight')
    await expect.poll(() => left(page, index)).toBe(16)
  }
  await page.keyboard.press('ArrowRight')
  await expect(card(page, 3)).toBeInViewport({ ratio: 0.99 })
  await page.keyboard.press('ArrowLeft')
  await expect.poll(() => left(page, 2)).toBe(16)
})

test('is a plain list without a keyboard stop where all cards fit', async ({ page }) => {
  await expect(carousel(page)).toHaveAttribute('tabindex', '0')
  await page.setViewportSize({ width: 820, height: 1180 })
  await expect(carousel(page)).toHaveCount(0)
})
