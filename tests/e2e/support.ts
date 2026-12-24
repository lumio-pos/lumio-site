import { expect, test as base, type Page } from '@playwright/test'

/**
 * By default the tests expect a build without VITE_BACKOFFICE_URL. To check the redirects, set it for
 * the build and for the test run: `VITE_BACKOFFICE_URL=http://localhost:4199 bun run build`
 */
export const backofficeUrl = process.env.VITE_BACKOFFICE_URL?.replace(/\/+$/, '')

/** Like `backofficeUrl`: set VITE_SITE_URL for the build and for the test run to check what needs an address. */
export const siteUrl = process.env.VITE_SITE_URL?.replace(/\/+$/, '')

export { expect }

export const landingTitle = /^Aplikasi kasir .* \| Lumio$/

const missingPath = '/tidak-ada/sama-sekali'

const allStatusPages = [
  { path: '/daftar', title: 'Daftar | Lumio', heading: 'Pendaftaran belum dibuka.', redirects: true },
  { path: '/masuk', title: 'Masuk | Lumio', heading: 'Halaman masuk belum dibuka.', redirects: true },
  { path: '/syarat-layanan', title: 'Syarat layanan | Lumio', heading: 'Syarat layanan sedang ditulis.' },
  { path: '/kebijakan-privasi', title: 'Kebijakan privasi | Lumio', heading: 'Kebijakan privasi sedang ditulis.' },
  { path: missingPath, title: 'Halaman tidak ditemukan | Lumio', heading: 'Halaman ini tidak ada.' },
]

/** The pages without a Figma design, except the ones that this build sends to the back office. */
export const statusPages = allStatusPages.filter((page) => !(page.redirects && backofficeUrl))

/** Every test fails on a console error or warning, unless it sets `expectProblems`. */
export const test = base.extend<{ expectProblems: boolean; problems: string[] }>({
  expectProblems: [false, { option: true }],
  problems: [
    async ({ page, expectProblems }, use) => {
      const problems: string[] = []
      page.on('pageerror', (error) => problems.push(String(error)))
      page.on('console', (message) => {
        // A host that answers the missing page with the status 404 is right, and browsers log that.
        if (message.location().url.endsWith(missingPath) && message.text().includes('404')) return
        if (message.type() === 'error' || message.type() === 'warning') problems.push(message.text())
      })
      await use(problems)
      if (!expectProblems) expect(problems, 'console errors and warnings').toEqual([])
    },
    { auto: true },
  ],
})

export const footerLink = (page: Page, name: string) =>
  page.locator('footer').getByRole('link', { name, exact: true })

/** A click that does not scroll to the element first, which Playwright's own click does. */
export const clickInPlace = (page: Page, name: string) =>
  footerLink(page, name).evaluate((link: HTMLElement) => link.click())

/** In Safari on a Mac, Tab alone skips links. Option and Tab goes to all of them. */
export const pressTab = (page: Page, key: 'Tab' | 'Shift+Tab' = 'Tab') => {
  const isSafari = page.context().browser()?.browserType().name() === 'webkit' && process.platform === 'darwin'
  return page.keyboard.press(isSafari ? `Alt+${key}` : key)
}

export const readScrollY = (page: Page) => page.evaluate(() => Math.round(window.scrollY))

/** Opens a page and waits until React runs it. The HTML is there earlier, but it does not react yet. */
export async function open(page: Page, path: string) {
  await page.goto(path)
  await page.waitForFunction(() => {
    const root = document.getElementById('root')?.firstElementChild
    return root && Object.keys(root).some((key) => key.startsWith('__reactFiber'))
  })
}

/** Until then the browser scrolls by itself. Never resolves on a phone or with reduced motion. */
export const smoothWheelReady = (page: Page) =>
  page.waitForFunction(() => document.documentElement.classList.contains('lenis'))

/** Resolves when the page has not scrolled or changed height for ten frames. */
export async function settled(page: Page) {
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        const read = () => `${window.scrollY} ${document.documentElement.scrollHeight}`
        let last = read()
        let still = 0
        const tick = () => {
          const now = read()
          still = now === last ? still + 1 : 0
          last = now
          if (still === 10) resolve()
          else requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }),
  )
}

export async function scrollTo(page: Page, y: number) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
  await settled(page)
}

/** Distance between the section and where it should land: under the header, or as far as the page scrolls. */
export async function missedBy(page: Page, id: string) {
  return page.evaluate((sectionId) => {
    const root = document.documentElement
    const section = document.getElementById(sectionId)
    // The page is still changing.
    if (!section) return Infinity
    const style = getComputedStyle(section)
    const inset = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + parseFloat(style.scrollMarginTop)
    const wanted = section.getBoundingClientRect().top + window.scrollY - inset
    const reachable = Math.max(0, Math.min(wanted, root.scrollHeight - root.clientHeight))
    return Math.abs(Math.round(window.scrollY - reachable))
  }, id)
}

export async function expectAt(page: Page, id: string) {
  await expect.poll(() => missedBy(page, id), { message: `#${id} is in place` }).toBeLessThanOrEqual(2)
  // It has to stay there, not only pass by.
  await settled(page)
  expect(await missedBy(page, id)).toBeLessThanOrEqual(2)
  expect(await readScrollY(page)).toBeGreaterThan(0)
}
