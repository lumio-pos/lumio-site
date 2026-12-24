import type { Page } from '@playwright/test'
import { expect, open, scrollTo, test } from './support'

/** The file with the player and the animations. */
const player = /\/characters-[\w-]+\.js$/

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

test('the scene moves until the visitor stops it', async ({ page }) => {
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

  await page.getByRole('button', { name: 'Jeda animasi' }).click()
  const play = page.getByRole('button', { name: 'Putar animasi' })
  await expect(play).toBeVisible()
  expect(await isMoving()).toBe(false)
  const running = await page.evaluate(
    () =>
      document.getAnimations().filter((animation) => {
        const target = (animation.effect as KeyframeEffect | null)?.target
        return animation.playState === 'running' && target?.closest('[aria-labelledby="hero-heading"]') && !target.closest('button')
      }).length,
  )
  expect(running, 'CSS animations that still run').toBe(0)

  // Safari does not focus a button that is clicked.
  await play.focus()
  await page.keyboard.press('Enter')
  await expect.poll(isMoving).toBe(true)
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
    await expect(page.getByRole('button', { name: 'Jeda animasi' })).toBeHidden()
    await expect(stillCashier(page)).toBeVisible()
  })
})

test.describe('without the player', () => {
  test.use({ expectProblems: true })

  test('the still artwork stays', async ({ page }) => {
    await page.route(player, (route) => route.abort())
    const failed = page.waitForEvent('requestfailed', (request) => player.test(request.url()))
    await openAtScene(page)
    await failed
    await expect(page.locator('[data-animated]')).toHaveCount(0)
    await expect(stillCashier(page)).toBeVisible()
  })
})
