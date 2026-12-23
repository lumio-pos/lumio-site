import { createRootRoute, HeadContent, Outlet, useMatch } from '@tanstack/react-router'
import { SiteLayout } from '@/layouts/SiteLayout'

export const Route = createRootRoute({ component: Root })

function Root() {
  const isLanding = useMatch({ from: '/', shouldThrow: false }) !== undefined

  return (
    <>
      <HeadContent />
      <SiteLayout showStickyCta={isLanding}>
        <Outlet />
      </SiteLayout>
    </>
  )
}
