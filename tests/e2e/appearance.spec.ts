import { expect, open, scrollTo, statusPages, test } from './support'

const widths = [320, 390, 768, 820, 1024, 1200, 1440, 1920]

for (const width of widths) {
  test(`${width}px: every page is complete and fits`, async ({ page }) => {
    const failed: string[] = []
    page.on('requestfailed', (request) => {
      const error = request.failure()?.errorText
      // Chromium cancels what is still loading when the test opens the next page.
      if (error !== 'net::ERR_ABORTED') failed.push(`${request.url()} ${error}`)
    })
    page.on('response', (response) => {
      // The not-found page may come with the status 404.
      if (response.status() >= 400 && !response.request().isNavigationRequest()) failed.push(`${response.url()} ${response.status()}`)
    })
    await page.setViewportSize({ width, height: 900 })

    for (const path of ['/', ...statusPages.map((entry) => entry.path)]) {
      await open(page, path)
      await expect(page.locator('h1')).toBeVisible()

      // Lazy images load on the way down.
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
          window.scrollTo({ top: y, behavior: 'instant' })
          await new Promise(requestAnimationFrame)
          await new Promise(requestAnimationFrame)
        }
      })
      const notLoaded = () =>
        page.evaluate(() =>
          [...document.images]
            // Artwork that hangs past the side of the screen never loads.
            .filter((image) => image.checkVisibility() && image.getBoundingClientRect().left < window.innerWidth)
            .filter((image) => !(image.complete && image.naturalWidth > 0))
            .map((image) => (image.currentSrc || image.src).slice(0, 200)),
        )
      await expect.poll(notLoaded, { message: `images on ${path}` }).toEqual([])

      await scrollTo(page, 0)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow, `horizontal overflow on ${path}`).toBe(0)
    }
    expect(failed, 'failed requests').toEqual([])
  })
}
