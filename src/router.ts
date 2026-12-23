import { createRouter } from '@tanstack/react-router'
import { pageTransition } from '@/lib/pageTransition'
import { ErrorPage } from '@/pages/status/ErrorPage'
import { NotFoundPage } from '@/pages/status/NotFoundPage'
import { routeTree } from '@/routeTree.gen'

/** The browser needs one router. The build makes one per page that it renders. */
export function createSiteRouter() {
  return createRouter({
    routeTree,
    defaultPreload: 'intent',
    defaultViewTransition: pageTransition,
    defaultErrorComponent: ErrorPage,
    defaultNotFoundComponent: NotFoundPage,
    scrollRestoration: true,
    // Going back must land at once, whatever `scroll-behavior` the stylesheet sets.
    scrollRestorationBehavior: 'instant',
    // `setupNavigationEffects` scrolls to sections.
    defaultHashScrollIntoView: false,
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof createSiteRouter>
  }
}
