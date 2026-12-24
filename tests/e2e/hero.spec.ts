import type { Locator, Page } from '@playwright/test'
import { expect, open, scrollTo, test } from './support'

/** The file with the player and the animations. */
const player = /\/story-[\w-]+\.js$/

/** The still layer of the scene that this screen size shows. */
const stillCashier = (page: Page) => page.locator('[aria-labelledby="hero-heading"] [data-layer="cashier"]').filter({ visible: true })

/** On a phone the cashier can start below the screen. */
async function openAtScene(page: Page) {
  await open(page, '/')
  // Not by visibility: the still layer hides as soon as the animation is there.
  await page.evaluate(() => {
    const layers = [...document.querySelectorAll('[aria-labelledby="hero-heading"] [data-layer="cashier"]')]
    layers.find((layer) => layer.getBoundingClientRect().width > 0)?.scrollIntoView({ block: 'center', behavior: 'instant' })
  })
}

/** Holds the story at one second. */
const seek = (scene: Locator, second: number) =>
  scene.evaluate((element, time) => {
    for (const animation of element.getAnimations({ subtree: true })) {
      if (animation instanceof CSSAnimation) continue
      animation.pause()
      animation.currentTime = time * 1000
    }
  }, second)

/** Keeps one picture of the sale back, so the story waits for it. Returns what lets it through. */
async function holdPicture(page: Page) {
  let release = () => {}
  const released = new Promise<void>((resolve) => (release = resolve))
  await page.route(/\/kasir-paid-[^/]+$/, async (route) => {
    await released
    await route.continue()
  })
  return release
}

/** The players of both people, in the scene that this screen size shows. */
const people = (page: Page) => page.locator('[aria-labelledby="hero-heading"] svg[preserveAspectRatio="none"]')

test('the scene moves while it is on screen', async ({ page }) => {
  await openAtScene(page)
  const cashier = page.locator('[data-animated] svg').first()
  await expect(cashier).toBeAttached()
  const frame = () => cashier.evaluate((svg) => svg.innerHTML)
  const isMoving = async () => {
    const before = await frame()
    await page.waitForTimeout(400)
    return (await frame()) !== before
  }
  await expect.poll(isMoving).toBe(true)
})

test('the screen shows the sale, and the customer comes and goes', async ({ page }) => {
  await openAtScene(page)
  const scene = page.locator('[data-animated]')
  await expect(scene).toHaveCount(1)
  /** The pictures that are on the screen at one second. */
  const at = async (second: number) => {
    await seek(scene, second)
    return scene.evaluate((element) => {
      const parts = [...element.querySelectorAll<HTMLElement>('[data-part]')]
      const isShown = (part: HTMLElement) => {
        const { opacity, clipPath } = getComputedStyle(part)
        return Number(opacity) > 0.99 && !clipPath.startsWith('circle(0%')
      }
      return parts.filter((part) => part.querySelector('img') && isShown(part)).map((part) => part.dataset.part)
    })
  }
  /** The people in the order of the page: the cashier, then the customer. */
  const customer = scene.locator('svg').nth(1)
  const left = () => customer.evaluate((svg) => svg.getBoundingClientRect().left)
  const width = await page.evaluate(() => document.documentElement.clientWidth)

  expect(await at(0)).toEqual([])
  expect(await at(2)).toEqual(['empty', 'qris'])
  expect(await at(4)).toEqual(['empty', 'paid'])
  expect(await left()).toBeLessThan(width)
  expect(await at(8)).toEqual(['empty'])
  expect(await left()).toBeGreaterThanOrEqual(width)
  expect(await at(13)).toEqual(['empty', 'es-kopi-susu', 'kopi-susu-oat', 'order-2', 'order-3'])
  expect(await left()).toBeLessThan(width)
  expect(await at(16)).toEqual(['empty', 'es-kopi-susu', 'kopi-susu-oat', 'croissant', 'aqua', 'order-2', 'order-3', 'order-4', 'order-5'])
  expect(await at(17.9)).toEqual([])
})

test('the shadow goes with the customer after the screen is turned', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 1366 })
  await openAtScene(page)
  const scene = page.locator('[data-animated]')
  await expect(scene).toHaveCount(1)
  await page.setViewportSize({ width: 1366, height: 1024 })
  const shadow = scene.locator('[data-layer="customer-front-shadow"]')
  await expect(shadow).toBeVisible()
  await seek(scene, 8)
  expect(await shadow.evaluate((element) => element.getBoundingClientRect().left)).toBeGreaterThanOrEqual(1366)
})

test('the scene moves when the screen was turned while it loaded', async ({ page }) => {
  await page.setViewportSize({ width: 744, height: 1133 })
  const release = await holdPicture(page)
  await openAtScene(page)
  await expect(people(page)).toHaveCount(2)
  await page.setViewportSize({ width: 1133, height: 744 })
  release()
  await expect(page.locator('[data-animated]').filter({ visible: true })).toHaveCount(1)
  await page.setViewportSize({ width: 744, height: 1133 })
  await expect(page.locator('[data-animated]').filter({ visible: true })).toHaveCount(1)
})

test('both people are there when motion was off for a moment while the scene loaded', async ({ page }) => {
  const release = await holdPicture(page)
  await openAtScene(page)
  await expect(people(page)).toHaveCount(2)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('[data-part]')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(page.locator('[data-part]').first()).toBeAttached()
  release()
  await expect(page.locator('[data-animated]')).toHaveCount(1)
  await expect(people(page)).toHaveCount(2)
})

test('the scene rests while it is off screen', async ({ page }) => {
  await openAtScene(page)
  await expect(page.locator('[data-animated][data-on-screen]')).toHaveCount(1)
  await scrollTo(page, 3000)
  await expect(page.locator('[data-on-screen]')).toHaveCount(0)
})

test.describe('reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('the artwork is still, and the player is not downloaded', async ({ page }) => {
    const requests: string[] = []
    page.on('request', (request) => requests.push(request.url()))
    await openAtScene(page)
    await page.waitForTimeout(2500)
    expect(requests.filter((url) => player.test(url))).toEqual([])
    await expect(stillCashier(page)).toBeVisible()
  })
})

test.describe('when a download fails', () => {
  test.use({ expectProblems: true })

  for (const [name, file] of [
    ['the player', player],
    ['a picture of the sale', /\/kasir-qris-[^/]+$/],
  ] as const) {
    test(`the still artwork stays without ${name}`, async ({ page }) => {
      await page.route(file, (route) => route.abort())
      const failed = page.waitForEvent('requestfailed', (request) => file.test(request.url()))
      await openAtScene(page)
      await failed
      // Long enough for the story to start, if it did not need the file.
      await page.waitForTimeout(1500)
      await expect(page.locator('[data-animated]')).toHaveCount(0)
      await expect(stillCashier(page)).toBeVisible()
    })
  }
})
