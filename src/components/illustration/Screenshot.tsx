import styles from './Screenshot.module.css'

/**
 * Widths cover 1x and 2x of the largest place that uses each screen.
 * scripts/build-screens.ts writes the files, and has the same list.
 */
const screens = {
  'kasir-sell': { width: 1280, height: 800, widths: [282, 564, 1056] },
  // The other screens of one sale, for the hero.
  'kasir-empty': { width: 1280, height: 800, widths: [282, 564] },
  'kasir-qris': { width: 1280, height: 800, widths: [282, 564] },
  'kasir-paid': { width: 1280, height: 800, widths: [282, 564] },
  'kasir-order-2': { width: 360, height: 752, widths: [80, 160] },
  'kasir-order-3': { width: 360, height: 752, widths: [80, 160] },
  'kasir-order-4': { width: 360, height: 752, widths: [80, 160] },
  'owner-home': { width: 360, height: 800, widths: [210, 420, 630] },
  'back-office-home': { width: 1440, height: 1000, widths: [600, 808, 1616] },
} as const

export type ScreenshotName = keyof typeof screens

// Without `no-inline` the small pictures end up inside the script, which every visitor waits for.
const files = import.meta.glob<string>('../../assets/screens/*.{avif,webp}', { eager: true, import: 'default', query: '?no-inline' })

const srcSet = (name: ScreenshotName, format: 'avif' | 'webp') =>
  screens[name].widths.map((width) => `${files[`../../assets/screens/${name}-${width}.${format}`]} ${width}w`).join(', ')

interface ScreenshotProps {
  name: ScreenshotName
  /** Width on the page, as in the `sizes` attribute of an image. */
  sizes: string
  alt?: string
  /** Loads at once. For a screen that is only added when it is needed. */
  eager?: boolean
}

/** A real screen of the product, loaded when it comes near the screen. As wide as its parent. */
export function Screenshot({ name, sizes, alt = '', eager = false }: ScreenshotProps) {
  const { width, height, widths } = screens[name]
  // Browsers that support `auto` measure a lazy image. The rest use the given width.
  const measured = eager ? sizes : `auto, ${sizes}`
  return (
    <picture className={styles.picture}>
      <source type="image/avif" srcSet={srcSet(name, 'avif')} sizes={measured} />
      <img
        src={files[`../../assets/screens/${name}-${widths[1]}.webp`]}
        srcSet={srcSet(name, 'webp')}
        sizes={measured}
        width={width}
        height={height}
        alt={alt}
        draggable={false}
        className={styles.image}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  )
}
