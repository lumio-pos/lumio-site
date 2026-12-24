/**
 * Writes the product screenshots that <Screenshot> uses, as AVIF and WebP in the widths below.
 *
 *   bun run build:screens
 *
 * To update a screen: export the component `Screenshot/...` of the Figma file `Site Lumio` as PNG (2x, the
 * phone 3x), replace the file in src/assets/screens/source, run this. The widths are also in Screenshot.tsx.
 * `kasir-order-2`, `-3` and `-4` are only the order of `Kasir sell, 2 items` and so on: 1840, 48, 720 by 1504 of the PNG.
 *
 * The encoder is not a dependency of the project, because this runs only when a screen changes: bunx
 * downloads it. The high quality and the full color resolution keep small text sharp.
 */
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ENCODER = 'sharp-cli@6.1.2'

const screens = {
  'kasir-sell': [282, 564, 1056],
  'kasir-empty': [282, 564],
  'kasir-qris': [282, 564],
  'kasir-paid': [282, 564],
  'kasir-order-2': [80, 160],
  'kasir-order-3': [80, 160],
  'kasir-order-4': [80, 160],
  'owner-home': [210, 420, 630],
  'back-office-home': [600, 808, 1616],
}

const formats = {
  avif: ['--quality', '60', '--effort', '8', '--chromaSubsampling', '4:4:4'],
  webp: ['--quality', '88', '--effort', '6', '--smartSubsample'],
}

const folder = fileURLToPath(new URL('../src/assets/screens', import.meta.url))

for (const [name, widths] of Object.entries(screens)) {
  for (const width of widths) {
    for (const [format, options] of Object.entries(formats)) {
      const input = join(folder, 'source', `${name}.png`)
      const output = join(folder, `${name}-${width}.${format}`)
      execFileSync(
        'bunx',
        [ENCODER, '-i', input, '-o', output, '--format', format, ...options, 'resize', String(width), '--', 'flatten', '#fff'],
        { stdio: 'inherit' },
      )
    }
  }
}
