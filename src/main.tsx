import { RouterProvider, type RegisteredRouter } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { setupNavigationEffects } from '@/lib/navigationEffects'
import { setupSmoothWheel } from '@/lib/smoothWheel'
import { createSiteRouter } from '@/router'
import '@/styles/index.css'

/** The build puts the content of the page in the HTML. The first render has to match it. */
async function hydrate(root: HTMLElement) {
  const router = createSiteRouter()
  // The code of the route must be there before the first render.
  await router.load()
  // Tells the router that the HTML came from its server renderer. Its own `hydrate` also wants the loader
  // data in an inline script, and this site has no loaders.
  router.ssr = { manifest: undefined }
  // The visitor could read and scroll before this script arrived, and a script in the HTML has already put
  // back the position of an earlier visit. So the first render leaves the page where it is.
  router.update({ ...router.options, scrollRestoration: () => false })
  const stop = router.subscribe('onRendered', () => {
    stop()
    router.update({ ...router.options, scrollRestoration: true })
  })
  setupNavigationEffects(router, { hydrated: true })
  setupSmoothWheel(router)
  hydrateRoot(root, <App router={router} />)
}

function render(root: HTMLElement) {
  const router = createSiteRouter()
  setupNavigationEffects(router)
  setupSmoothWheel(router)
  createRoot(root).render(<App router={router} />)
}

function App({ router }: { router: RegisteredRouter }) {
  return (
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  )
}

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root element')
const page = document.documentElement

if (page.hidden) {
  // The host answered with the file of another page, see index.html. Nothing of it may stay.
  root.replaceChildren()
  for (const tag of document.head.querySelectorAll('[data-page-head]')) tag.remove()
  page.hidden = false
  render(root)
} else if (root.firstElementChild) {
  void hydrate(root)
} else {
  // `bun run dev` serves an empty page.
  render(root)
}
