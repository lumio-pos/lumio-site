import { createFileRoute, redirect } from '@tanstack/react-router'
import { statusContent } from '@/content/status'
import { backofficeHref } from '@/lib/config'
import { statusHead } from '@/lib/pageHead'
import { StatusPage } from '@/pages/status/StatusPage'

const content = statusContent.register

export const Route = createFileRoute('/daftar')({
  beforeLoad: () => {
    const href = backofficeHref('register')
    if (href) throw redirect({ href })
  },
  head: () => statusHead(content, '/daftar'),
  component: () => <StatusPage title={content.title} body={content.body} actions={content.actions} illustration="welcome" />,
})
