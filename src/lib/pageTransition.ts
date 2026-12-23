import type { AnyRoute, RouterOptions } from '@tanstack/react-router'
import { prefersReducedMotion } from '@/lib/prefersReducedMotion'

/**
 * A second navigation cuts the running transition short, and the browser reports that as an
 * unhandled error. The router does not hand out the transition, so it is taken from the document.
 */
function ignoreInterruption() {
  document.activeViewTransition?.ready.catch(() => {})
}

/**
 * View transitions for route changes only, with the type `page`:
 * `html:active-view-transition-type(page)::view-transition-new(root) { ... }`.
 *
 * Browsers with view transitions but without types get none, because the router would then also
 * animate every hash change on the same page.
 */
export const pageTransition: RouterOptions<AnyRoute, 'never'>['defaultViewTransition'] =
  typeof CSS !== 'undefined' && CSS.supports('selector(:active-view-transition-type(page))')
    ? {
        types: ({ fromLocation, pathChanged }) => {
          if (!fromLocation || !pathChanged || prefersReducedMotion()) return false
          // The router starts the transition right after this returns.
          queueMicrotask(ignoreInterruption)
          return ['page']
        },
      }
    : false
