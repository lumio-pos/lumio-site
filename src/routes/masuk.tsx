import { createFileRoute, redirect } from '@tanstack/react-router'
import { statusContent } from '@/content/status'
import { backofficeHref } from '@/lib/config'
import { statusHead } from '@/lib/pageHead'
import { StatusPage } from '@/pages/status/StatusPage'

const content = statusContent.signIn

export const Route = createFileRoute('/masuk')({
  beforeLoad: () => {
    const href = backofficeHref('signIn')
    if (href) throw redirect({ href })
  },
  head: () => statusHead(content, '/masuk'),
  component: () => <StatusPage title={content.title} body={content.body} actions={content.actions} illustration="back-office-login" />,
})
