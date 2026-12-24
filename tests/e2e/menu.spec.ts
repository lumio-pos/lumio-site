import type { Page } from '@playwright/test'
import { expect, expectAt, open, pressTab, readScrollY, scrollTo, settled, smoothWheelReady, test } from './support'

const openButton = (page: Page) => page.getByRole('button', { name: 'Buka menu' })
const menu = (page: Page) => page.getByRole('dialog', { name: 'Menu' })
const menuLink = (page: Page, name: string) => menu(page).getByRole('link', { name, exact: true })

/** Below the panel, where only the scrim is. */
async function scrimPoint(page: Page) {
  const { width, height } = page.viewportSize()!
  return { x: width / 2, y: height - 60 }
}

test.beforeEach(async ({ page }) => {
  await open(page, '/')
})

test('keyboard: opens, keeps focus inside, and Escape gives focus back', async ({ page }) => {
  await openButton(page).focus()
  await page.keyboard.press('Enter')
  await expect(menu(page)).toBeVisible()
  await expect(menu(page).getByRole('button', { name: 'Tutup menu' })).toBeFocused()

  for (const name of ['Fitur', 'Sehari di toko', 'Cara mulai', 'Harga', 'Masuk', 'Coba gratis']) {
    await pressTab(page)
    await expect(menuLink(page, name)).toBeFocused()
  }
  // Past the last link focus may visit the browser itself, and never the page behind the menu.
  await pressTab(page)
  expect(
    await page.evaluate(() => document.activeElement === document.body || document.activeElement?.closest('dialog') !== null),
  ).toBe(true)

  await page.keyboard.press('Escape')
  await expect(menu(page)).toBeHidden()
  await expect(openButton(page)).toBeFocused()
})

test('the cross and the area next to the menu close it, and the page behind stays still', async ({ page, browserName, isMobile, hasTouch }) => {
  if (!hasTouch) await smoothWheelReady(page)
  await openButton(page).click()
  await page.mouse.move(100, 300)
  // Playwright has no wheel in mobile WebKit.
  if (!(browserName === 'webkit' && isMobile)) await page.mouse.wheel(0, 600)
  await settled(page)
  await menu(page).getByRole('button', { name: 'Tutup menu' }).click()
  await expect(menu(page)).toBeHidden()
  expect(await readScrollY(page)).toBe(0)

  await openButton(page).click()
  await expect(menu(page)).toBeVisible()
  const { x, y } = await scrimPoint(page)
  await page.mouse.click(x, y)
  await expect(menu(page)).toBeHidden()
  await expect(openButton(page)).toBeFocused()
})

test('double clicks count as one', async ({ page }) => {
  await openButton(page).dblclick()
  await expect(menu(page)).toBeVisible()

  // A link right under the pointer, behind the menu.
  const { x, y } = await scrimPoint(page)
  await page.evaluate((top) => {
    const link = document.querySelector<HTMLElement>('main a')!
    link.style.cssText = `position: fixed; inset: ${top - 40}px 0 auto; z-index: 9`
  }, y)
  await page.mouse.dblclick(x, y)
  await expect(menu(page)).toBeHidden()
  await expect(page).toHaveURL('/')

  // The next click works as usual.
  await page.mouse.click(x, y)
  await expect(page).not.toHaveURL('/')
})

test('a section link closes the menu, lands, and works again', async ({ page }) => {
  for (let visit = 0; visit < 2; visit++) {
    await openButton(page).click()
    await menuLink(page, 'Cara mulai').click()
    await expect(menu(page)).toBeHidden()
    await expectAt(page, 'cara-mulai')
    await expect(page.locator('#cara-mulai')).toBeFocused()
    await scrollTo(page, 0)
  }
})

test('closes on a page link, on back, and on a link to the open page', async ({ page }) => {
  await openButton(page).click()
  await menuLink(page, 'Harga').click()
  await expectAt(page, 'harga')
  await scrollTo(page, 0)
  await openButton(page).click()
  await page.goBack()
  await expect(menu(page)).toBeHidden()
  await expect(page).toHaveURL('/')

  await openButton(page).click()
  await menuLink(page, 'Lumio').click()
  await expect(menu(page)).toBeHidden()
})

test('stays open when a link opens in a new tab', async ({ page, context }) => {
  await openButton(page).click()
  const newTab = context.waitForEvent('page')
  await menuLink(page, 'Fitur').click({ modifiers: ['ControlOrMeta'] })
  await newTab
  await expect(menu(page)).toBeVisible()
})

test('closes when the screen gets wide enough for the full navigation', async ({ page }) => {
  await openButton(page).click()
  await page.setViewportSize({ width: 864, height: 700 })
  await expect(menu(page)).toBeHidden()
  await expect(page.getByRole('navigation', { name: 'Navigasi utama' })).toBeVisible()
  await expect(page.locator('html')).toHaveCSS('overflow-y', 'visible')
})

test('every link can be reached on a phone on its side', async ({ page }) => {
  await page.setViewportSize({ width: 667, height: 320 })
  await openButton(page).click()
  await menuLink(page, 'Coba gratis').scrollIntoViewIfNeeded()
  await expect(menuLink(page, 'Coba gratis')).toBeInViewport({ ratio: 1 })
})
