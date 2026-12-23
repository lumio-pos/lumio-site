import { createRequestHandler, RouterServer } from '@tanstack/react-router/ssr/server'
import { prerender } from 'react-dom/static'
import { createSiteRouter } from '@/router'

/** Loaded by scripts/prerender.ts during the build. Nothing here reaches the browser. */

/** Path patterns of all routes, for example `/daftar`, and `/$` for the not-found page. */
export const routePaths = Object.keys(createSiteRouter().routesByPath)

type RenderedPage = { redirect: string } | { html: string }

/** Renders one address to HTML. Throws when any part of the page fails, so a broken page never ships. */
export async function renderPage(path: string): Promise<RenderedPage> {
  const request = new Request(new URL(path, 'http://localhost'))
  const handle = createRequestHandler({ createRouter: createSiteRouter, request })

  const response = await handle(async ({ router, responseHeaders }) => {
    const failed = router.stores.matches.get().find((match) => match.status !== 'success')
    if (failed) throw new Error(`${path}: route ${failed.routeId} ended as "${failed.status}"`, { cause: failed.error })

    const errors: unknown[] = []
    const { prelude } = await prerender(<RouterServer router={router} />, {
      onError: (error) => void errors.push(error),
      // React moves large parts to the end of the HTML and lets a script put them in place. Without a
      // script they would stay hidden, so everything is written where it belongs.
      progressiveChunkSize: Infinity,
    })
    if (errors.length > 0) throw new Error(`${path}: a component failed to render`, { cause: errors[0] })
    return new Response(prelude, { headers: responseHeaders })
  })

  const redirect = response.headers.get('location')
  return redirect ? { redirect } : { html: await response.text() }
}
