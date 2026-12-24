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

/** The cashier and both customers, in the scene that this screen size shows. */
const people = (page: Page) => page.locator('[aria-labelledby="hero-heading"] svg[preserveAspectRatio="none"]')

/** The left side of the box of a person and of what is drawn, once the player has drawn it, and the place in the order. */
async function measure(svg: SVGElement | HTMLElement) {
  await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
  const isShown = (element: Element | null): boolean =>
    !element || element === svg || (getComputedStyle(element).opacity !== '0' && getComputedStyle(element).display !== 'none' && isShown(element.parentElement))
  const shapes = [...svg.querySelectorAll('path')].filter((path) => path.getBoundingClientRect().width > 0 && !path.closest('defs') && isShown(path))
  return {
    box: svg.getBoundingClientRect().left,
    drawing: Math.min(...shapes.map((path) => path.getBoundingClientRect().left)),
    order: Number(svg.parentElement && getComputedStyle(svg.parentElement).zIndex),
  }
}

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

test('the screen shows the sale', async ({ page }) => {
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

  expect(await at(0)).toEqual([])
  expect(await at(2)).toEqual(['empty', 'qris'])
  expect(await at(4)).toEqual(['empty', 'paid'])
  expect(await at(8)).toEqual(['empty'])
  expect(await at(13)).toEqual(['empty', 'es-kopi-susu', 'kopi-susu-oat', 'order-2', 'order-3'])
  expect(await at(16)).toEqual(['empty', 'es-kopi-susu', 'kopi-susu-oat', 'croissant', 'aqua', 'order-2', 'order-3', 'order-4', 'order-5'])
  expect(await at(17.9)).toEqual([])
})

test('both customers get their turn at the counter', async ({ page }) => {
  await openAtScene(page)
  const scene = page.locator('[data-animated]')
  await expect(scene).toHaveCount(1)
  const width = await page.evaluate(() => document.documentElement.clientWidth)
  /** Where a customer is at one second. A hand can be left of the box, which `reach` measures. */
  const at = async (second: number) => {
    await seek(scene, second)
    const [first, next] = await Promise.all([1, 2].map((person) => people(page).nth(person).evaluate(measure)))
    if (!first || !next) throw new Error('A customer is missing.')
    return {
      first: first.drawing < width,
      next: next.drawing < width,
      atCounter: first.box < next.box ? 'first' : 'next',
      inFront: first.order > next.order ? 'first' : 'next',
      nextReachesOut: next.box - next.drawing > 5,
    }
  }

  expect(await at(2)).toMatchObject({ atCounter: 'first', inFront: 'first', nextReachesOut: false })
  expect(await at(4)).toMatchObject({ first: true, atCounter: 'first' })
  // The first one has left, and the next one orders and pays.
  expect(await at(8)).toMatchObject({ first: false })
  expect(await at(13)).toMatchObject({ next: true, atCounter: 'next', inFront: 'next' })
  expect(await at(20)).toMatchObject({ next: true, atCounter: 'next', inFront: 'next', nextReachesOut: true })
  // The other way around.
  expect(await at(26.5)).toMatchObject({ next: false })
  expect(await at(31)).toMatchObject({ first: true, atCounter: 'first', inFront: 'first' })
})

test('each round begins with both customers where the artwork has them', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await openAtScene(page)
  const scene = page.locator('[data-animated]')
  await expect(scene).toHaveCount(1)
  for (const second of [0, 36]) {
    await seek(scene, second)
    for (const [person, layer] of [
      [1, 'customer-front'],
      [2, 'customer-back'],
    ] as const) {
      const drawn = await people(page).nth(person).boundingBox()
      const still = await scene.locator(`[data-layer="${layer}"]`).boundingBox()
      expect(Math.abs((drawn?.x ?? 0) - (still?.x ?? NaN))).toBeLessThan(1)
      expect(Math.abs((drawn?.y ?? 0) - (still?.y ?? NaN))).toBeLessThan(1)
    }
  }
})

test('the customer walks in once where the artwork has none', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openAtScene(page)
  const scene = page.locator('[data-animated]')
  await expect(scene).toHaveCount(1)
  const customer = people(page).nth(1)
  const isHere = async () => (await customer.evaluate(measure)).drawing < 390

  await seek(scene, 0)
  expect(await isHere()).toBe(false)
  await seek(scene, 2)
  expect(await isHere()).toBe(true)
  await seek(scene, 36)
  expect(await isHere()).toBe(true)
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
  await expect(people(page)).toHaveCount(3)
  await page.setViewportSize({ width: 1133, height: 744 })
  release()
  await expect(page.locator('[data-animated]').filter({ visible: true })).toHaveCount(1)
  await page.setViewportSize({ width: 744, height: 1133 })
  await expect(page.locator('[data-animated]').filter({ visible: true })).toHaveCount(1)
})

test('everybody is there when motion was off for a moment while the scene loaded', async ({ page }) => {
  const release = await holdPicture(page)
  await openAtScene(page)
  await expect(people(page)).toHaveCount(3)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('[data-part]')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(page.locator('[data-part]').first()).toBeAttached()
  release()
  await expect(page.locator('[data-animated]')).toHaveCount(1)
  await expect(people(page)).toHaveCount(3)
})

test('the scene moves until nothing of it is on screen, and then starts again', async ({ page }) => {
  await openAtScene(page)
  const scene = page.locator('[data-animated]')
  await expect(scene).toHaveCount(1)
  /** The seconds of all parts of the story, which are together. */
  const seconds = () =>
    scene.evaluate((element) => {
      const story = element.getAnimations({ subtree: true }).filter((animation) => !(animation instanceof CSSAnimation))
      return [...new Set(story.map((animation) => Number(animation.currentTime) / 1000))]
    })
  const bottom = await scene.evaluate((element) => element.getBoundingClientRect().bottom + window.scrollY)
  await scene.evaluate((element) => {
    for (const animation of element.getAnimations({ subtree: true })) if (!(animation instanceof CSSAnimation)) animation.currentTime = 20_000
  })

  // Only a strip of the floor is left.
  await scrollTo(page, bottom - 20)
  const [before = 0] = await seconds()
  expect(before).toBeGreaterThan(20)
  await expect.poll(async () => (await seconds())[0]).toBeGreaterThan(before)

  await scrollTo(page, bottom + 20)
  await expect.poll(seconds).toEqual([0])

  await scrollTo(page, bottom - 20)
  await expect.poll(async () => (await seconds())[0]).toBeGreaterThan(0)
  expect((await seconds())[0]).toBeLessThan(20)
})

test.describe('while the page still arrives', () => {
  test.use({ javaScriptEnabled: false })

  test('the hero already has its full height', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    const readHeight = async () => (await page.locator('[aria-labelledby="hero-heading"]').boundingBox())!.height
    const html = await (await page.goto('/'))!.text()
    const height = await readHeight()

    // What a slow connection has sent so far. The artwork comes first in the page, and here half of it is there.
    const body = html.slice(0, html.indexOf('data-layer="cashier"'))
    await page.route('/', (route) => route.fulfill({ contentType: 'text/html', body }))
    await page.goto('/')
    await expect(page.locator('h1')).toHaveCount(0)
    expect(await readHeight()).toBeCloseTo(height, 1)
  })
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
