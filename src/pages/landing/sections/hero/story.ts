import lottie from 'lottie-web/build/player/lottie_light'
import cashierData from '@/assets/animations/hero-cashier.json'
import customerData from '@/assets/animations/hero-customer.json'
import { products, x, y, type SalePart } from './sale'

/*
 * The story of one sale, in seconds. Only useStory.ts loads this file, after the page is ready.
 *
 * It begins with the artwork of Figma: the order is complete, and the cashier holds the coffee. Then he pays with his
 * phone (0.5), gets the coffee (4), and leaves (5). The next customer walks in (9), and orders (11.4) what the
 * artwork shows, so the last frame is the first one again.
 */
const LENGTH = 18
/** Of the two characters. */
const FPS = 60

const PAY = 0.75
const CODE = 1.05
const PAID = 2.5
const NEXT = 5.6
/** The first product is tapped twice, and gets into the order with the second tap. */
const FIRST_TAP = 11.45
const TAPS = { 'es-kopi-susu': 11.8, 'kopi-susu-oat': 12.5, croissant: 13.9, aqua: 14.7 }
/** The parts of the order go together, when the picture below them shows the same. */
const ORDERED = 17

export interface Story {
  play: () => void
  pause: () => void
}

export interface Cast {
  scene: HTMLElement
  cashier: HTMLElement
  customer: HTMLElement
}

type Step = readonly [second: number, frame: Keyframe]

// `--ease-out` and `--ease-in-out` of styles/motion.css. A keyframe takes no variable.
const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)'
const EASE_IN_OUT = 'cubic-bezier(0.65, 0, 0.35, 1)'

/**
 * `viewBoxSize` is the part of an animation that the still layer shows. The animation gets the box of that layer,
 * because a browser rounds a box to whole pixels, and another box could round the other way.
 *
 * `signal` takes everything away again, also while the story still loads. The player empties its element then, so a
 * new story may only start after that.
 */
export async function createStory({ scene, cashier, customer }: Cast, cashierBox: string, signal: AbortSignal): Promise<Story> {
  const characters = [
    { container: cashier, animationData: cashierData as unknown, viewBoxSize: cashierBox },
    { container: customer, animationData: customerData as unknown, viewBoxSize: '8 8 215 430' },
  ].map(({ container, animationData, viewBoxSize }) =>
    lottie.loadAnimation({
      container,
      animationData,
      renderer: 'svg',
      loop: false,
      autoplay: false,
      rendererSettings: { preserveAspectRatio: 'none', viewBoxSize },
    }),
  )
  const pictures = scene.querySelectorAll<HTMLImageElement>('[data-part] img')
  let animations: Animation[] = []
  let request = 0
  const destroy = () => {
    cancelAnimationFrame(request)
    animations.forEach((animation) => animation.cancel())
    characters.forEach((item) => item.destroy())
  }
  signal.addEventListener('abort', destroy)
  try {
    await Promise.all([
      ...characters.map((item) => item.isLoaded || new Promise<void>((done) => void item.addEventListener('DOMLoaded', () => done()))),
      ...[...pictures].map((picture) => picture.decode()),
    ])
    signal.throwIfAborted()
    animations = [...sale(scene), ...arm(scene), ...walk(scene, customer)]
  } catch (error) {
    // Without one of its parts the sale makes no sense. The still artwork stays.
    destroy()
    throw error
  }
  animations.forEach((animation) => animation.pause())
  // Every animation has the same time, so one of them is the clock of the characters.
  const clock = animations[0]
  const now = () => Number(clock?.currentTime ?? 0)

  // In whole frames, so a screen of 120 Hz does not draw each one twice.
  const draw = () => characters.forEach((item) => item.goToAndStop(Math.round((now() / 1000) * FPS) % (LENGTH * FPS), true))
  const tick = () => {
    draw()
    request = requestAnimationFrame(tick)
  }
  draw()

  return {
    play: () => {
      const time = now()
      for (const animation of animations) {
        // The entrance on a small screen happens once. To play it after its end would start it again.
        if (time >= Number(animation.effect?.getComputedTiming().endTime)) continue
        animation.currentTime = time
        animation.play()
      }
      tick()
    },
    pause: () => {
      cancelAnimationFrame(request)
      animations.forEach((animation) => animation.pause())
    },
  }
}

function find(scene: HTMLElement, selector: string) {
  const element = scene.querySelector(selector)
  if (!element) throw new Error(`The hero has no ${selector}`)
  return element
}

/** Repeats with the story. The first step is at 0 and the last one at the end. */
function track(target: Element, steps: readonly Step[]) {
  const frames = steps.map(([second, frame]) => ({ easing: EASE_IN_OUT, ...frame, offset: second / LENGTH }))
  return target.animate(frames, { duration: LENGTH * 1000, iterations: Infinity })
}

/** There from one second until the order is complete, with a short fade in. */
const shown = (second: number, fade = 0.1): Step[] => [
  [0, { opacity: 0 }],
  [second, { opacity: 0 }],
  [second + fade, { opacity: 1 }],
  [ORDERED, { opacity: 1 }],
  [ORDERED + 0.02, { opacity: 0 }],
  [LENGTH, { opacity: 0 }],
]

function sale(scene: HTMLElement) {
  const part = (name: SalePart) => find(scene, `[data-part="${name}"]`)
  const pop = (second: number): Step[] => [
    [0, { transform: 'none' }],
    [second - 0.12, { transform: 'none' }],
    [second, { transform: 'scale(0.93)', easing: EASE_OUT }],
    [second + 0.4, { transform: 'none' }],
    [LENGTH, { transform: 'none' }],
  ]
  const [first] = products
  const middle = ({ area: [left, top, width, height] }: (typeof products)[number]) => [left + width / 2, top + height / 2] as const
  /** The finger: a circle that lands on every place that is tapped. */
  const touches: (readonly [second: number, x: number, y: number])[] = [
    [PAY, 1100, 732],
    [NEXT, 680, 616],
    [FIRST_TAP, ...middle(first)],
    ...products.map((product) => [TAPS[product.tile], ...middle(product)] as const),
  ]
  const finger = touches.flatMap(([second, left, top], index): Step[] => {
    const at = { transform: `translate(${x(left)}, ${y(top)})` }
    const next = touches[index + 1]?.[0] ?? LENGTH
    return [
      [second - 0.24, at],
      [Math.min(second + 0.4, next - 0.25), at],
    ]
  })
  const touch = touches.flatMap(([second]): Step[] => [
    [second - 0.2, { opacity: 0, transform: 'scale(1.7)' }],
    [second, { opacity: 1, transform: 'scale(0.9)', easing: EASE_OUT }],
    [second + 0.14, { opacity: 0, transform: 'scale(1.5)' }],
  ])

  /** The new line of the order lights up. The box is as high as the first line. */
  const [, firstTop, , firstHeight] = first.line
  const light = products.flatMap(({ tile, line: [, top, , height] }): Step[] => {
    const second = TAPS[tile]
    const transform = `translateY(${((top - firstTop) / firstHeight) * 100}%) scaleY(${height / firstHeight})`
    return [
      [second, { opacity: 0, transform }],
      [second + 0.12, { opacity: 0.75, transform }],
      [second + 0.6, { opacity: 0, transform }],
    ]
  })

  return [
    // First, because it takes over from the code while that is still there.
    track(part('empty'), shown(CODE + 0.6, 0.02)),
    ...products.flatMap(({ tile, order }) => [
      track(part(tile), shown(TAPS[tile])),
      track(part(tile), pop(TAPS[tile])),
      track(part(order), shown(TAPS[tile])),
    ]),
    track(part('line'), [[0, { opacity: 0 }], ...light, [LENGTH, { opacity: 0 }]]),
    track(part('qris'), [
      [0, { opacity: 0, transform: 'translateY(6%)' }],
      [CODE, { opacity: 0, transform: 'translateY(6%)', easing: EASE_OUT }],
      [CODE + 0.35, { opacity: 1, transform: 'none' }],
      [PAID + 0.6, { opacity: 1, transform: 'none' }],
      [PAID + 0.62, { opacity: 0, transform: 'none' }],
      [LENGTH, { opacity: 0, transform: 'none' }],
    ]),
    track(part('scan'), [
      [0, { opacity: 0, transform: 'none' }],
      [CODE + 0.4, { opacity: 0, transform: 'none' }],
      [CODE + 0.5, { opacity: 1, transform: 'none' }],
      [CODE + 0.95, { opacity: 1, transform: 'translateY(100%)' }],
      [CODE + 1.4, { opacity: 1, transform: 'none' }],
      [CODE + 1.45, { opacity: 0, transform: 'none' }],
      [LENGTH, { opacity: 0, transform: 'none' }],
    ]),
    // Opens as a circle around the mark.
    track(part('paid'), [
      [0, { clipPath: 'circle(0% at var(--mark))', opacity: 1 }],
      [PAID, { clipPath: 'circle(0% at var(--mark))', opacity: 1 }],
      [PAID + 0.55, { clipPath: 'circle(110% at var(--mark))', opacity: 1 }],
      [NEXT + 0.1, { clipPath: 'circle(110% at var(--mark))', opacity: 1 }],
      [NEXT + 0.35, { clipPath: 'circle(110% at var(--mark))', opacity: 0 }],
      // Closes at once, or the browser would draw the circle until the end.
      [NEXT + 0.36, { clipPath: 'circle(0% at var(--mark))', opacity: 0 }],
      [LENGTH, { clipPath: 'circle(0% at var(--mark))', opacity: 0 }],
    ]),
    track(part('finger'), [[0, {}], ...finger, [LENGTH, {}]]),
    track(part('touch'), [[0, { opacity: 0, transform: 'scale(1.7)' }], ...touch, [LENGTH, { opacity: 0, transform: 'scale(1.7)' }]]),
  ]
}

/** The arm on the tablet. It turns at the shoulder: down is beside the tablet, 0 is on the button. */
function arm(scene: HTMLElement) {
  const turn = (degrees: number, press = 0) => ({ transform: `translateY(${press}px) rotate(${degrees}deg)` })
  const taps = [FIRST_TAP, ...Object.values(TAPS)]
  const tapping = taps.flatMap((second, index): Step[] => {
    const next = taps[index + 1] ?? LENGTH
    const steps: Step[] = [
      [second - 0.16, turn(-9)],
      [second, { ...turn(-14, 1), easing: EASE_OUT }],
    ]
    // Rests between two taps that are far apart.
    return next - second > 0.6 ? [...steps, [second + 0.25, turn(-12)]] : steps
  })
  const press: Step[] = [PAY, ...taps].flatMap((second): Step[] => [
    [second - 0.05, { transform: 'none', easing: EASE_OUT }],
    [second + 0.05, { transform: `translateY(${second === PAY ? 2 : 1}px)`, easing: EASE_OUT }],
    [second + 0.2, { transform: 'none' }],
  ])
  const pressed: Step[] = [[0, { transform: 'none' }], ...press, [LENGTH, { transform: 'none' }]]

  return [
    track(find(scene, '[data-layer="tapping-arm"]'), [
      [0, turn(0)],
      [0.2, turn(0)],
      [0.5, turn(3)],
      [PAY, { ...turn(0, 2), easing: EASE_OUT }],
      [PAY + 0.2, turn(0)],
      [PAY + 0.75, turn(-22)],
      [10.8, turn(-22)],
      [11.2, turn(-12)],
      ...tapping,
      [15.4, turn(-12)],
      [16.4, turn(0)],
      [LENGTH, turn(0)],
    ]),
    track(find(scene, '[data-layer="tablet"]'), pressed),
    track(find(scene, '[data-slot="screen"]'), pressed),
  ]
}

/** The way of the customer, from his place to outside the screen and back. `--way-out` is its length. */
function walk(scene: HTMLElement, customer: HTMLElement) {
  const away = { transform: 'translateX(var(--way-out))' }
  const here = { transform: 'translateX(0)' }
  const distance = scene.getBoundingClientRect().right - customer.getBoundingClientRect().left
  // The drawn legs cover the width of his box in one second. Never so slow that he is late. There is nothing to
  // measure when the visitor has turned the screen, and now sees the other scene.
  const seconds = Math.min(Math.max(distance / customer.offsetWidth || 0, 0.8), 2)

  const way: Step[] = [
    [0, here],
    [5.2, { ...here, easing: 'cubic-bezier(0.4, 0.1, 0.8, 0.9)' }],
    [5.2 + seconds * 1.1, away],
    [10.55 - seconds, { ...away, easing: 'cubic-bezier(0.2, 0.1, 0.6, 0.9)' }],
    [10.55, here],
    [LENGTH, here],
  ]
  // Only the wide artwork has one.
  const shadow = scene.querySelector('[data-layer="customer-front-shadow"]')
  // Where the artwork has no customer, the first one walks in when it is time to pay. Elsewhere `--entrance` is 0.
  const outside = { translate: 'var(--entrance)' }
  const entrance = [outside, { ...outside, offset: 0.15, easing: EASE_OUT }, { translate: '0' }]
  return [
    track(customer, way),
    ...(shadow ? [track(shadow, way)] : []),
    customer.animate(entrance, { duration: 1400, fill: 'backwards' }),
  ]
}
