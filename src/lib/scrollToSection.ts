import { prefersReducedMotion } from '@/lib/prefersReducedMotion'

/** How long a landing is corrected while content above the section is still loading. */
const SETTLE_MS = 5000

let stopCurrent: (() => void) | undefined

/** Ends the correction of an earlier scroll, for example because the user went to another page. */
export function cancelSectionScroll() {
  stopCurrent?.()
}

/**
 * Scrolls to a section and keeps it in place until the page settles.
 *
 * A smooth scroll aims at the position the section had at the start. Lazy images that load on the
 * way move the section, so the scroll is aimed again each time the page changes height.
 * Any input from the user ends this: the page never fights their own scrolling.
 *
 * The header is not sticky, so a section lands at the top of the screen. Its own padding gives the space.
 */
export function scrollToSection(id: string, { smooth }: { smooth: boolean }) {
  cancelSectionScroll()

  const behavior: ScrollBehavior = smooth && !prefersReducedMotion() ? 'smooth' : 'instant'
  const aim = () => document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' })

  const controller = new AbortController()
  const resizeObserver = new ResizeObserver(aim)
  const stop = () => {
    controller.abort()
    resizeObserver.disconnect()
    clearTimeout(timer)
  }
  const timer = setTimeout(stop, SETTLE_MS)
  stopCurrent = stop

  const { signal } = controller
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const) {
    window.addEventListener(type, stop, { signal, passive: true })
  }

  aim()
  resizeObserver.observe(document.body)
}
