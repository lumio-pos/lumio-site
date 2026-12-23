import type { RegisteredRouter } from '@tanstack/react-router'
import { moveFocusTo } from '@/lib/focus'
import { prefersReducedMotion } from '@/lib/prefersReducedMotion'
import { cancelSectionScroll, scrollToSection } from '@/lib/scrollToSection'

/** Moves focus to the new page, so a screen reader starts there and not on the link that is gone. */
function focusPage() {
  const target = document.querySelector<HTMLElement>('main h1') ?? document.querySelector<HTMLElement>('main')
  if (target) moveFocusTo(target)
}

/** After back or forward: focus goes to what is on screen. On the heading, Tab would jump back to the top. */
function focusRestoredPosition() {
  const sections = [...document.querySelectorAll<HTMLElement>('main > section')]
  const middle = window.innerHeight / 2
  const current = sections.find((section) => section.getBoundingClientRect().bottom > middle) ?? sections.at(-1)
  if (window.scrollY > 0 && current) moveFocusTo(current)
  else focusPage()
}

/** True after a reload, or when the browser's back button brought the visitor in from another site. */
function isReturnVisit() {
  const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  return entry !== undefined && entry.type !== 'navigate'
}

/** True while the page is where the browser put it when it opened at a section. */
function isAtSection(section: HTMLElement) {
  const isAtEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
  return Math.abs(section.getBoundingClientRect().top) < 2 || isAtEnd
}

/**
 * What happens after the router has rendered a location: where focus goes, and scrolling to a
 * section. The router's own hash scrolling is off, because it does nothing when the same
 * section link is clicked again after scrolling away, and it misses when lazy images load.
 *
 * On back, forward and reload the router restores the saved position, and this does not scroll.
 *
 * `hydrated`: the page was in the HTML, so the visitor may have scrolled before this script arrived.
 */
export function setupNavigationEffects(router: RegisteredRouter, { hydrated = false } = {}) {
  let isReturn = isReturnVisit()
  let isHydration = hydrated

  router.history.subscribe(({ action }) => {
    isReturn = action.type !== 'PUSH' && action.type !== 'REPLACE'
  })
  router.subscribe('onBeforeNavigate', cancelSectionScroll)

  router.subscribe('onRendered', ({ fromLocation, toLocation, pathChanged, hrefChanged }) => {
    const wasReturn = isReturn
    // Clicking a link to the current address does not reach the history, so it never counts as a return.
    isReturn = false

    if (isHydration) {
      isHydration = false
      // Firefox warns about a lookup with an empty id.
      const section = toLocation.hash ? document.getElementById(toLocation.hash) : null
      if (wasReturn || !section || !isAtSection(section)) return
      moveFocusTo(section)
      scrollToSection(toLocation.hash, { smooth: false })
      return
    }

    if (wasReturn) {
      // After a reload there is no earlier location, and the browser decides about focus.
      if (fromLocation) focusRestoredPosition()
      return
    }

    if (toLocation.hash) {
      const section = document.getElementById(toLocation.hash)
      if (section) moveFocusTo(section)
      else if (fromLocation && pathChanged) focusPage()
      // On a page that just opened there is nothing to scroll past, so it opens at the section.
      scrollToSection(toLocation.hash, { smooth: fromLocation !== undefined && !pathChanged })
    } else if (fromLocation && pathChanged) {
      focusPage()
    } else if (fromLocation && !hrefChanged) {
      // A link to the page you are on, such as the logo, goes back to the top.
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
    }
  })
}
