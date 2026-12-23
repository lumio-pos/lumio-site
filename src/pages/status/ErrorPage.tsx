import { useRouter } from '@tanstack/react-router'
import { useEffect } from 'react'
import { errorContent } from '@/content/status'
import { moveFocusTo } from '@/lib/focus'
import { StatusPage } from '@/pages/status/StatusPage'

export function ErrorPage() {
  const router = useRouter()

  // This page can replace the one that got the focus after a link, and then nothing would be announced.
  useEffect(() => {
    const heading = document.querySelector<HTMLElement>('main h1')
    if (heading) moveFocusTo(heading)
  }, [])

  // After a new release the old script files are gone, and only a reload gets the new ones.
  // Offline a reload would lose the page, so there the router tries the route again.
  const retry = () => {
    if (navigator.onLine) window.location.reload()
    else void router.invalidate()
  }

  return (
    <StatusPage
      title={errorContent.title}
      body={errorContent.body}
      illustration="something-went-wrong"
      actions={[{ label: errorContent.retry, onClick: retry }, ...errorContent.actions]}
    />
  )
}
