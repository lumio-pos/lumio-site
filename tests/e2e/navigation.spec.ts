import type { Page } from '@playwright/test'
import {
  backofficeUrl, clickInPlace, expect, expectAt, footerLink, landingTitle, missedBy, open, pressTab, readScrollY, scrollTo, settled,
  siteUrl, statusPages, test,
} from './support'

const legalPage = statusPages.find((page) => page.path === '/syarat-layanan')!

/** Records every view transition the router starts. */
async function countTransitions(page: Page) {
  await page.addInitScript(() => {
    const counter = window as unknown as { transitions: number }
    counter.transitions = 0
    const start = document.startViewTransition.bind(document)
    document.startViewTransition = (options) => {
      counter.transitions++
      return start(options)
    }
  })
  return () => page.evaluate(() => (window as unknown as { transitions: number }).transitions)
}

test.describe('direct visits', () => {
  test('landing page', async ({ page }) => {
    await open(page, '/')
    await expect(page).toHaveTitle(landingTitle)
    await expect(page.locator('main')).toHaveCount(1)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute('content', /noindex/)
    // The first load leaves focus alone.
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true)
  })

  for (const { path, title, heading } of statusPages) {
    test(path, async ({ page }) => {
      await open(page, path)
      await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()
      await expect(page).toHaveTitle(title)
      await expect(page.locator('main')).toHaveCount(1)
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
    })
  }

  test('each page has one set of head tags', async ({ page }) => {
    const descriptions = new Set<string>()
    const paths = ['/', ...statusPages.map((entry) => entry.path)]
    for (const path of paths) {
      await open(page, path)
      await expect(page.locator('head > title')).toHaveCount(1)
      const description = page.locator('meta[name="description"]')
      await expect(description).toHaveCount(1)
      descriptions.add((await description.getAttribute('content'))!)
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', await page.title())
    }
    expect(descriptions.size).toBe(paths.length)
  })

  test('search engines get the address, the name and the prices', async ({ page }) => {
    test.skip(!siteUrl, 'Needs a build with VITE_SITE_URL')
    await open(page, '/')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${siteUrl}/`)

    const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!) as {
      '@graph': { '@type': string; name: string; url: string; offers?: { price: number }[] }[]
    }
    expect(data['@graph'].map((item) => item['@type'])).toEqual(['Organization', 'WebSite', 'SoftwareApplication'])
    for (const item of data['@graph']) expect(item).toMatchObject({ name: 'Lumio', url: `${siteUrl}/` })
    // Search engines punish prices that the page does not show.
    const prices = data['@graph'].flatMap((item) => item.offers ?? []).map((offer) => offer.price)
    expect(prices).toHaveLength(2)
    for (const price of prices) {
      await expect(page.locator('#harga')).toContainText(`Rp ${String(price).replace(/\B(?=(\d{3})+$)/g, '.')}`)
    }
  })
})

test.describe('section links', () => {
  for (const id of ['fitur', 'sehari-di-toko', 'cara-mulai', 'harga']) {
    test(`direct visit to /#${id}`, async ({ page }) => {
      await open(page, `/#${id}`)
      await expectAt(page, id)
    })
  }

  test('from the same page, and the same link again after scrolling away', async ({ page }) => {
    await open(page, '/')
    await footerLink(page, 'Fitur').click()
    await expect(page).toHaveURL('/#fitur')
    await expectAt(page, 'fitur')

    await scrollTo(page, 300)
    await footerLink(page, 'Fitur').click()
    await expectAt(page, 'fitur')

    await footerLink(page, 'Cara mulai').click()
    await expectAt(page, 'cara-mulai')
  })

  test('from another route', async ({ page }) => {
    await open(page, legalPage.path)
    await footerLink(page, 'Harga').click()
    await expect(page).toHaveURL('/#harga')
    await expectAt(page, 'harga')
  })

  test('content that loads above the section on the way does not move the landing', async ({ page }) => {
    await open(page, '/')
    // Starts at the top, so the content arrives in the middle of a long scroll.
    await footerLink(page, 'Cara mulai').evaluate(async (link: HTMLElement) => {
      link.click()
      for (let i = 0; i < 4; i++) {
        await new Promise((resolve) => setTimeout(resolve, 80))
        const image = document.createElement('div')
        image.style.height = '400px'
        document.getElementById('sehari-di-toko')!.prepend(image)
      }
    })
    await expectAt(page, 'cara-mulai')
  })

  test('input from the user ends the scroll', async ({ page, browserName, isMobile }) => {
    test.skip(browserName === 'webkit' && isMobile, 'Playwright has no wheel here')
    await open(page, '/#harga')
    await expectAt(page, 'harga')
    await page.mouse.wheel(0, -1200)
    await expect.poll(() => missedBy(page, 'harga')).toBeGreaterThan(300)
    await page.evaluate(() => (document.body.style.paddingBottom = '50px'))
    await settled(page)
    expect(await missedBy(page, 'harga')).toBeGreaterThan(300)
  })

  test('reduced motion jumps at once', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await open(page, '/')
    // Counts frames in which the page moved. A jump is one.
    await page.evaluate(() => {
      const seen = window as unknown as { positions: Set<number> }
      seen.positions = new Set()
      addEventListener('scroll', () => seen.positions.add(Math.round(scrollY)))
    })
    await footerLink(page, 'Fitur').evaluate((link: HTMLElement) => link.click())
    await expectAt(page, 'fitur')
    expect(await page.evaluate(() => (window as unknown as { positions: Set<number> }).positions.size)).toBe(1)
  })
})

test.describe('history and focus', () => {
  test('back and forward restore the position', async ({ page }) => {
    await open(page, '/')
    await scrollTo(page, 1500)
    await clickInPlace(page, 'Syarat layanan')
    await expect(page).toHaveTitle(legalPage.title)
    await expect.poll(() => readScrollY(page)).toBe(0)

    await page.goBack()
    await expect(page).toHaveTitle(landingTitle)
    await expect.poll(() => readScrollY(page)).toBe(1500)

    await page.goForward()
    await expect(page).toHaveTitle(legalPage.title)
    await expect.poll(() => readScrollY(page)).toBe(0)
  })

  test('back to a section address restores the position, not the section', async ({ page }) => {
    await open(page, '/#fitur')
    await expectAt(page, 'fitur')
    const before = (await readScrollY(page)) + 400
    await scrollTo(page, before)
    await clickInPlace(page, 'Kebijakan privasi')
    await expect(page).toHaveTitle('Kebijakan privasi | Lumio')
    await page.goBack()
    await expect(page).toHaveTitle(landingTitle)
    await expect.poll(() => readScrollY(page)).toBe(before)
    await settled(page)
    expect(await readScrollY(page)).toBe(before)
  })

  test('back and forward between sections restore the position', async ({ page }) => {
    await open(page, '/')
    await clickInPlace(page, 'Fitur')
    await expectAt(page, 'fitur')
    await clickInPlace(page, 'Harga')
    await expectAt(page, 'harga')
    await page.goBack()
    await expect(page).toHaveURL('/#fitur')
    await expectAt(page, 'fitur')
    await page.goBack()
    await expect(page).toHaveURL('/')
    await expect.poll(() => readScrollY(page)).toBe(0)
    await page.goForward()
    await expectAt(page, 'fitur')
  })

  test('focus moves to the heading of a new page', async ({ page }) => {
    await open(page, '/')
    await footerLink(page, 'Syarat layanan').click()
    await expect(page.getByRole('heading', { level: 1, name: legalPage.heading })).toBeFocused()
  })

  for (const [from, path] of [['the same page', '/'], ['another page', legalPage.path]] as const) {
    test(`a section link on ${from} moves focus into the section`, async ({ page }) => {
      await open(page, path)
      await footerLink(page, 'Cara mulai').click()
      await expectAt(page, 'cara-mulai')
      await expect(page.locator('#cara-mulai')).toBeFocused()
      await pressTab(page)
      await expect(page.locator('#cara-mulai').getByRole('link').first()).toBeFocused()
    })
  }

  test('after going back, Tab continues from what is on screen', async ({ page }) => {
    await open(page, '/#cara-mulai')
    await expectAt(page, 'cara-mulai')
    await clickInPlace(page, 'Syarat layanan')
    await expect(page).toHaveTitle(legalPage.title)
    await page.goBack()
    await expectAt(page, 'cara-mulai')
    await pressTab(page)
    await expect(page.locator('#cara-mulai').getByRole('link').first()).toBeFocused()
  })

  test('a double click adds one entry to the history', async ({ page }) => {
    await open(page, '/')
    const before = await page.evaluate(() => history.length)
    await footerLink(page, 'Syarat layanan').dblclick()
    await expect(page).toHaveTitle(legalPage.title)
    await settled(page)
    expect(await page.evaluate(() => history.length)).toBe(before + 1)
  })

  test('a section link opened in a new tab lands on the section', async ({ page, context }) => {
    await open(page, '/')
    const newTab = context.waitForEvent('page')
    await footerLink(page, 'Harga').click({ modifiers: ['ControlOrMeta'] })
    const tab = await newTab
    await expectAt(tab, 'harga')
    await expect(page).toHaveURL('/')
  })

  test('the skip link moves focus to the content', async ({ page }) => {
    await open(page, legalPage.path)
    await pressTab(page)
    const skipLink = page.getByRole('link', { name: 'Lewati ke konten' })
    await expect(skipLink).toBeFocused()
    await expect(skipLink).toBeInViewport()
    await page.keyboard.press('Enter')
    await expect(page.locator('main')).toBeFocused()
    await expect(page).toHaveURL(legalPage.path)
  })
})

test('page transitions run on route changes only', async ({ page }) => {
  const transitions = await countTransitions(page)
  await open(page, '/')
  await footerLink(page, 'Fitur').click()
  await expectAt(page, 'fitur')
  expect(await transitions()).toBe(0)
  await footerLink(page, 'Syarat layanan').click()
  await expect(page).toHaveTitle(legalPage.title)
  expect(await transitions()).toBe(1)
})

test('a route change plays the page transition styles', async ({ page }) => {
  await open(page, '/')
  const names = await footerLink(page, 'Syarat layanan').evaluate(async (link: HTMLElement) => {
    link.click()
    const seen = new Set<string>()
    for (let frame = 0; frame < 30; frame++) {
      await new Promise(requestAnimationFrame)
      for (const animation of document.getAnimations()) {
        const target = (animation.effect as KeyframeEffect).pseudoElement
        if (target?.startsWith('::view-transition')) seen.add(`${target} ${(animation as CSSAnimation).animationName}`)
      }
    }
    return [...seen]
  })
  expect(names).toContain('::view-transition-old(root) page-leave')
})

test('fast navigation leaves no errors and ends on the last page', async ({ page }) => {
  await open(page, '/')
  for (const name of ['Syarat layanan', 'Kebijakan privasi', 'Syarat layanan', 'Harga']) {
    await clickInPlace(page, name)
    // Two frames: enough to start a page transition, and not enough to finish it.
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  }
  await expect(page).toHaveTitle(landingTitle)
  await expectAt(page, 'harga')
})

test.describe('back office redirects', () => {
  test.skip(!backofficeUrl, 'VITE_BACKOFFICE_URL is not set')

  test.beforeEach(async ({ page }) => {
    await page.route(`${backofficeUrl}/**`, (route) =>
      route.fulfill({ contentType: 'text/html', body: '<title>Back office</title>' }),
    )
  })

  for (const [path, target] of [
    ['/daftar', '/sign-up'],
    ['/masuk', '/sign-in'],
  ] as const) {
    test(`${path} goes to the back office`, async ({ page }) => {
      await page.goto(path)
      await expect(page).toHaveURL(backofficeUrl + target)
    })
  }

  test('a link leaves only when it is clicked, and back returns to the page', async ({ page }) => {
    await open(page, '/')
    const link = footerLink(page, 'Daftar')
    await link.hover()
    await page.waitForTimeout(300)
    await expect(page).toHaveURL('/')
    await link.click()
    await expect(page).toHaveURL(`${backofficeUrl}/sign-up`)
    await page.goBack()
    await expect(page).toHaveTitle(landingTitle)
  })
})
