import type { CSSProperties } from 'react'
import { Screenshot, type ScreenshotName } from '@/components/illustration'
import { products, x, y, type Area, type SalePart } from './sale'
import styles from './SaleScreen.module.css'

/** The order next to the products. The pictures `kasir-order-*` show only this part. */
const order: Area = [920, 24, 360, 752]

/** Shows only one area of a picture, and lets it grow from its middle. */
const only = ([left, top, width, height]: Area): CSSProperties => ({
  clipPath: `inset(${y(top)} ${x(1280 - left - width)} ${y(800 - top - height)} ${x(left)})`,
  transformOrigin: `${x(left + width / 2)} ${y(top + height / 2)}`,
})

const place = ([left, top, width, height]: Area): CSSProperties => ({ left: x(left), top: y(top), width: x(width), height: y(height) })

const sizes = '(width >= 54rem) 282px, (width >= 546px) 244px, 45vw'

function Picture({ part, name, area }: { part: SalePart; name: ScreenshotName; area?: Area }) {
  return (
    <div data-part={part} className={styles.part} style={area && only(area)}>
      <Screenshot name={name} sizes={sizes} eager />
    </div>
  )
}

/**
 * The parts of one sale, on top of the picture with the full order. They are pictures of the app, so a tile that is
 * tapped is the same area of another picture. All of them are hidden until story.ts runs.
 */
export function SaleScreen() {
  return (
    <div className={styles.sale}>
      <Picture part="empty" name="kasir-empty" />
      {products.map(({ tile, area }) => (
        <Picture key={tile} part={tile} name="kasir-sell" area={area} />
      ))}
      {([2, 3, 4] as const).map((items) => (
        <div key={items} data-part={`order-${items}` satisfies SalePart} className={styles.part} style={place(order)}>
          <Screenshot name={`kasir-order-${items}`} sizes="80px" eager />
        </div>
      ))}
      <Picture part="order-5" name="kasir-sell" area={order} />
      <div data-part="line" className={styles.line} style={place(products[0].line)} />
      <Picture part="qris" name="kasir-qris" />
      <div data-part="scan" className={styles.scan} style={place([120, 169, 520, 462])} />
      <Picture part="paid" name="kasir-paid" />
      <div data-part="finger" className={styles.part}>
        <div data-part="touch" className={styles.touch} />
      </div>
    </div>
  )
}
