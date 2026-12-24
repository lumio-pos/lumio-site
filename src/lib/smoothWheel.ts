import type { RegisteredRouter } from '@tanstack/react-router'
import type { VirtualScrollData } from 'lenis'
import { prefersReducedMotion } from '@/lib/prefersReducedMotion'
import { whenIdle } from '@/lib/whenIdle'

/** A finger scrolls smoothly by itself, so a phone does not download the library. */
const MOUSE = '(hover: hover) and (pointer: fine)'

/** Every other way to move the page starts with one of these: a link, a key, the scrollbar. */
const OTHER_INPUT = ['pointerdown', 'click', 'keydown'] as const

/** What this turns down, the browser scrolls. */
function isForThePage({ deltaX, deltaY, event }: VirtualScrollData) {
  // Sideways: the carousel, or the swipe to the page before.
  if (event.shiftKey || Math.abs(deltaX) > Math.abs(deltaY)) return false
  // The browser has begun to scroll with this gesture. Both at once would move the page twice.
  if (!event.cancelable) return false
  // Zoomed in with two fingers, the wheel moves the view over the page. Only the browser can do that.
  if (window.visualViewport && window.visualViewport.scale > 1) return false
  // The open menu scrolls by itself.
  return !(event.target instanceof Element && event.target.closest('dialog'))
}

/**
 * A mouse wheel moves the page in steps. Lenis turns them into one glide.
 * Until it is there, and when it does not arrive, the wheel works as the browser has it.
 */
export function setupSmoothWheel(router: RegisteredRouter) {
  if (!window.matchMedia(MOUSE).matches || prefersReducedMotion()) return

  const start = async () => {
    const { default: Lenis } = await import('lenis')
    // `naiveDimensions` reads the height of the page at each step. The height it keeps otherwise is that of the
    // page before, for a moment after each navigation.
    const lenis = new Lenis({ autoRaf: true, naiveDimensions: true, virtualScroll: isForThePage })
    // The glide sets the position in every frame, so it would pull the page back from where the visitor goes.
    const endGlide = () => lenis.reset()
    for (const type of OTHER_INPUT) window.addEventListener(type, endGlide, { capture: true })
    // The wheel can still turn after the click, until the router has put the new page in its place.
    router.subscribe('onRendered', endGlide)
  }
  whenIdle(() => void start().catch(() => undefined))
}
