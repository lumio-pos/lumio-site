import type { Page } from '@playwright/test'
import { expect, open, test } from './support'

const captions = (page: Page) => page.locator('#fitur [data-screen]').getByRole('button')

/** The devices in front, and the captions that are pressed. */
const state = (page: Page) =>
  page.locator('#fitur [data-screen]').evaluateAll((items) => ({
    front: items.filter((item) => item.querySelector('[data-active]')).map((item) => item.getAttribute('data-screen')),
    pressed: items
      .filter((item) => item.querySelector('button')?.getAttribute('aria-pressed') === 'true')
      .map((item) => item.getAttribute('data-screen')),
  }))
const expectState = (page: Page, front: string[], pressed: string[]) =>
  expect.poll(() => state(page)).toEqual({ front, pressed })

const caption = { tablet: 0, web: 1, phone: 2 }
const away = (page: Page) => page.mouse.move(2, 2)

test.beforeEach(async ({ page }) => {
  await open(page, '/')
})

test('mouse: hover previews, a click keeps, a second click lets go', async ({ page }) => {
  await expect(captions(page)).toHaveCount(3)
  await expectState(page, [], [])
  await captions(page).nth(caption.web).hover()
  await expectState(page, ['web'], [])
  await away(page)
  await expectState(page, [], [])

  await captions(page).nth(caption.web).click()
  await away(page)
  await expectState(page, ['web'], ['web'])
  await captions(page).nth(caption.phone).hover()
  await expectState(page, ['phone'], ['web'])
  await captions(page).nth(caption.phone).click()
  await away(page)
  await expectState(page, ['phone'], ['phone'])
  await captions(page).nth(caption.phone).click()
  await away(page)
  await expectState(page, [], [])
})

test('keyboard: focus previews, Space and Enter keep and let go', async ({ page }) => {
  await captions(page).nth(caption.tablet).focus()
  await page.keyboard.press('Tab')
  await expectState(page, ['web'], [])
  await page.keyboard.press('Space')
  await expectState(page, ['web'], ['web'])
  await page.keyboard.press('Tab')
  await expectState(page, ['phone'], ['web'])
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Enter')
  await expectState(page, ['web'], [])
})

test('a caption has its text as its name', async ({ page }) => {
  for (const item of await page.locator('#fitur [data-screen]').all()) {
    await expect(item.getByRole('button')).toHaveAccessibleName(await item.locator('h3').innerText().then((title) => new RegExp(`^${title}`)))
  }
})

test('there are no buttons where every device has its own place', async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1180 })
  await expect(captions(page)).toHaveCount(0)
})

test.describe('touch', () => {
  test.use({ hasTouch: true })

  test('a tap keeps, another tap lets go', async ({ page }) => {
    await captions(page).nth(caption.phone).tap()
    await expectState(page, ['phone'], ['phone'])
    await captions(page).nth(caption.phone).tap()
    await expectState(page, [], [])
  })
})
