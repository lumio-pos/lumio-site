/** One part of the screen that story.ts moves. */
export type SalePart =
  | 'empty'
  | Product['tile']
  | Product['order']
  | 'line'
  | 'qris'
  | 'scan'
  | 'paid'
  | 'finger'
  | 'touch'

/** Left, top, width and height on the screen of the app, which is 1280 by 800. */
export type Area = readonly [x: number, y: number, width: number, height: number]

export const x = (value: number) => `${(value / 1280) * 100}%`
export const y = (value: number) => `${(value / 800) * 100}%`

/** What the customer orders: the tile of the product, the order after its tap, and the line that this adds. */
export const products = [
  { tile: 'es-kopi-susu', area: [103, 175, 191, 202], order: 'order-2', line: [920, 104, 360, 67] },
  { tile: 'kopi-susu-oat', area: [304, 175, 191, 202], order: 'order-3', line: [920, 171, 360, 68] },
  { tile: 'croissant', area: [505, 387, 191, 202], order: 'order-4', line: [920, 239, 360, 44] },
  { tile: 'aqua', area: [304, 599, 191, 177], order: 'order-5', line: [920, 283, 360, 44] },
] as const satisfies readonly { tile: string; area: Area; order: string; line: Area }[]

type Product = (typeof products)[number]
