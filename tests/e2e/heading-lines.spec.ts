import type { Page } from '@playwright/test'
import { expect, open, scrollTo, settled, test } from './support'

/** Breaks into lines by itself: the text has no line breaks of its own. */
const heading = '#problem-heading'

/** The words of each line, read from where the browser puts them. */
const readLines = (page: Page) =>
  page.locator(heading).evaluate((element) => {
    const text = document.createTreeWalker(element, NodeFilter.SHOW_TEXT).nextNode() as Text
    const lines = new Map<number, string>()
    for (const { 0: word, index } of text.data.matchAll(/\S+/g)) {
      const range = document.createRange()
      range.setStart(text, index)
      range.setEnd(text, index + word.length)
      const top = Math.round(range.getBoundingClientRect().top)
      lines.set(top, lines.has(top) ? `${lines.get(top)} ${word}` : word)
    }
    return [...lines.values()]
  })

const opacity = (page: Page) => page.locator(`${heading} > span`).evaluate((element) => getComputedStyle(element).opacity)

/** Below the screen at every size, so the heading waits. */
async function openAbove(page: Page) {
  await page.setViewportSize({ width: page.viewportSize()!.width, height: 500 })
  await open(page, '/')
}

const goTo = (page: Page) =>
  page.locator(heading).evaluate((element) => {
    window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - 150, behavior: 'instant' })
  })

test('a heading rises in the lines that the browser made, and is one text again afterwards', async ({ page }) => {
  await openAbove(page)
  await expect.poll(() => opacity(page)).toBe('0')
  const wanted = await readLines(page)
  expect(wanted.length).toBeGreaterThan(1)
  const height = await page.locator(heading).evaluate((element) => element.getBoundingClientRect().height)

  await page.locator(heading).evaluate((element) => {
    const seen = window as unknown as { split: { lines: string[]; name: string; height: number }[] }
    seen.split = []
    new MutationObserver(() => {
      const lines = [...element.querySelectorAll('span > span > span:has(> span)')]
      if (lines.length === 0) return
      seen.split.push({
        lines: lines.map((line) => line.textContent),
        name: element.textContent,
        height: element.getBoundingClientRect().height,
      })
    }).observe(element, { childList: true, subtree: true })
  })
  const text = await page.locator(heading).textContent()
  await goTo(page)

  await expect(page.locator(`${heading} span span span`)).not.toHaveCount(0)
  await expect(page.locator(`${heading} span span span`)).toHaveCount(0)
  expect(await opacity(page)).toBe('1')
  expect(await page.locator(heading).textContent()).toBe(text)
  expect(await page.evaluate(() => (window as unknown as { split: unknown[] }).split)).toEqual([{ lines: wanted, name: text, height }])

  // Once: going away and back does not play it again.
  await scrollTo(page, 0)
  await goTo(page)
  await settled(page)
  await expect(page.locator(`${heading} span span span`)).toHaveCount(0)
  expect(await opacity(page)).toBe('1')
})

test('motion that is switched off on the way leaves one text', async ({ page }) => {
  await openAbove(page)
  await expect.poll(() => opacity(page)).toBe('0')
  await goTo(page)
  await expect(page.locator(`${heading} span span span`)).not.toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator(`${heading} span span span`)).toHaveCount(0)
  expect(await opacity(page)).toBe('1')
})

test('in the hero only the headline moves', async ({ page }) => {
  await page.goto('/')
  const moving = await page.locator('[aria-labelledby="hero-heading"]').evaluate((hero) => {
    const text = [...hero.querySelectorAll('h1 span > span, p, a')]
    return text.filter((element) => getComputedStyle(element).animationName !== 'none').map((element) => element.textContent)
  })
  expect(moving).toEqual(['Toko ramai,', 'hitungan', 'tetap beres.'])
  await expect(page.getByRole('heading', { level: 1, name: 'Toko ramai, hitungan tetap beres.', exact: true })).toBeVisible()
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('every heading is there as one text', async ({ page }) => {
    await page.goto('/')
    const headings = page.locator('main').getByRole('heading', { level: 2 })
    expect(await headings.count()).toBeGreaterThan(4)
    for (const item of await headings.all()) {
      await expect(item.locator('span span')).toHaveCount(0)
      await expect(item.locator('> span')).toHaveCSS('opacity', '1')
    }
  })
})
