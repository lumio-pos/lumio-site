import type { Page } from '@playwright/test'
import { clickInPlace, expect, expectAt, landingTitle, open, readScrollY, scrollTo, settled, smoothWheelReady, test } from './support'

async function openWithWheel(page: Page) {
  await open(page, '/')
  await smoothWheelReady(page)
  await page.mouse.move(400, 300)
}

/** Resolves in the middle of a glide of `delta`. */
async function startGlide(page: Page, delta: number) {
  const from = await readScrollY(page)
  await page.mouse.wheel(0, delta)
  await page.waitForFunction(([start]) => Math.abs(window.scrollY - start!) > 20, [from])
}

test.describe('with a mouse', () => {
  test.beforeEach(({ hasTouch }) => test.skip(hasTouch, 'a phone has no wheel'))

  test('one step of the wheel becomes a glide of the same length', async ({ page }) => {
    await openWithWheel(page)
    await page.evaluate(() => {
      const seen = window as unknown as { positions: Set<number> }
      seen.positions = new Set()
      addEventListener('scroll', () => seen.positions.add(scrollY))
    })
    await page.mouse.wheel(0, 400)
    await expect.poll(() => readScrollY(page)).toBe(400)
    expect(await page.evaluate(() => (window as unknown as { positions: Set<number> }).positions.size)).toBeGreaterThan(10)
  })

  test('a section link in the middle of a glide goes to the section', async ({ page }) => {
    await openWithWheel(page)
    await startGlide(page, 3000)
    await clickInPlace(page, 'Harga')
    await expectAt(page, 'harga')
  })

  test('a key in the middle of a glide ends it', async ({ page }) => {
    await openWithWheel(page)
    await startGlide(page, 3000)
    await page.keyboard.press('Home')
    await expect.poll(() => readScrollY(page)).toBe(0)
    await settled(page)
    expect(await readScrollY(page)).toBe(0)
  })

  test('back in the middle of a glide restores the position', async ({ page }) => {
    await openWithWheel(page)
    await scrollTo(page, 1500)
    await clickInPlace(page, 'Harga')
    await expectAt(page, 'harga')
    await startGlide(page, -2000)
    await page.evaluate(() => history.back())
    await expect(page).toHaveTitle(landingTitle)
    await expect.poll(() => readScrollY(page)).toBe(1500)
    await settled(page)
    expect(await readScrollY(page)).toBe(1500)
  })

  test('a wheel that still turns after a click does not move the new page', async ({ page }) => {
    // So low that the short page can scroll as well.
    await page.setViewportSize({ width: 1440, height: 400 })
    await openWithWheel(page)
    await scrollTo(page, 3000)
    await clickInPlace(page, 'Syarat layanan')
    await page.mouse.wheel(0, 30)
    await expect(page).toHaveTitle('Syarat layanan | Lumio')
    await settled(page)
    expect(await readScrollY(page)).toBeLessThanOrEqual(30)
  })

  test('the wheel works at once after going back from a short page', async ({ page }) => {
    await openWithWheel(page)
    await scrollTo(page, 3000)
    await clickInPlace(page, 'Syarat layanan')
    await expect(page).toHaveTitle('Syarat layanan | Lumio')
    await settled(page)
    await page.evaluate(() => history.back())
    await page.waitForFunction(() => Math.round(window.scrollY) === 3000)
    await page.mouse.wheel(0, 200)
    await expect.poll(() => readScrollY(page)).toBe(3200)
  })

  test('what is not for the page stays with the browser', async ({ page }) => {
    await openWithWheel(page)
    const isTaken = (init: Pick<WheelEventInit, 'deltaX' | 'deltaY' | 'shiftKey'>) =>
      page.evaluate((options) => {
        const event = new WheelEvent('wheel', { bubbles: true, cancelable: true, ...options })
        document.querySelector('main')!.dispatchEvent(event)
        return event.defaultPrevented
      }, init)
    expect(await isTaken({ deltaX: 10, deltaY: 60 })).toBe(true)
    expect(await isTaken({ deltaX: 60, deltaY: 10 }), 'sideways').toBe(false)
    expect(await isTaken({ deltaY: 60, shiftKey: true }), 'sideways with Shift').toBe(false)
    await page.evaluate(() => Object.defineProperty(window.visualViewport, 'scale', { value: 2 }))
    expect(await isTaken({ deltaY: 60 }), 'zoomed in').toBe(false)
  })

  test('a gesture that the browser already scrolls does not move the page twice', async ({ page }) => {
    await openWithWheel(page)
    await page.evaluate(() => {
      const event = new WheelEvent('wheel', { bubbles: true, cancelable: false, deltaY: 300 })
      document.querySelector('main')!.dispatchEvent(event)
    })
    await settled(page)
    expect(await readScrollY(page)).toBe(0)
  })
})

test('a phone, and a visitor who wants less motion, do not download it', async ({ page, hasTouch }) => {
  if (!hasTouch) await page.emulateMedia({ reducedMotion: 'reduce' })
  const scripts: string[] = []
  page.on('request', (request) => scripts.push(request.url()))
  await open(page, '/')
  // The same moment at which it would start.
  await page.waitForTimeout(1800)
  expect(scripts.some((url) => url.includes('/assets/index-'))).toBe(true)
  expect(scripts.filter((url) => url.includes('lenis'))).toEqual([])
})
