import { defineConfig, devices } from '@playwright/test'

/** Tests a build that already exists. Point these at another one: `E2E_DIST=/tmp/build E2E_PORT=4300`. */
const port = process.env.E2E_PORT ?? '4173'
const folder = process.env.E2E_DIST ?? 'dist'
const baseURL = `http://localhost:${port}`

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  workers: 4,
  reporter: 'list',
  use: { baseURL, trace: 'retain-on-failure' },
  // A spec about one layout runs only where that layout exists, and `appearance` sets its own widths.
  projects: [
    { name: 'desktop', testIgnore: /(menu|sticky-cta|carousel)\.spec/, use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'tablet', testMatch: /(menu|sticky-cta)\.spec/, use: { ...devices['Desktop Chrome'], viewport: { width: 820, height: 1180 } } },
    { name: 'mobile', testIgnore: /(appearance|device-stage|failures)\.spec/, use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: `bun run preview --port ${port} --strictPort --outDir "${folder}"`,
    url: baseURL,
    reuseExistingServer: true,
  },
})
