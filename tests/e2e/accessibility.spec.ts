import AxeBuilder from '@axe-core/playwright'
import type { Page } from '@playwright/test'
import { expect, open, scrollTo, settled, statusPages, test } from './support'

/** Rules with a clear answer only. Contrast on artwork is measured by hand, because axe cannot see through it. */
async function expectNoViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target.join(' ')).join(', ')}`)).toEqual([])
}

/** In steps, so every entrance plays and every image loads. */
async function readToTheEnd(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < height; y += 600) await scrollTo(page, y)
  await settled(page)
}

test.use({ contextOptions: { reducedMotion: 'reduce' } })

test('landing page, in the middle and at the end', async ({ page }) => {
  await open(page, '/')
  // On small screens the sticky call to action shows here.
  await scrollTo(page, 3000)
  await expectNoViolations(page)
  await readToTheEnd(page)
  await expectNoViolations(page)
})

for (const { path } of statusPages) {
  test(path, async ({ page }) => {
    await open(page, path)
    await expectNoViolations(page)
  })
}

test('open menu', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the wide header has no menu')
  await open(page, '/')
  await page.getByRole('button', { name: 'Buka menu' }).click()
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible()
  await expectNoViolations(page)
})

/** Hidden text for screen readers must not make the page wider. */
test('no sideways scrolling', async ({ page }) => {
  await open(page, '/')
  await readToTheEnd(page)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
})
