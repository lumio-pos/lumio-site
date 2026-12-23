import { createFileRoute } from '@tanstack/react-router'
import { statusContent } from '@/content/status'
import { statusHead } from '@/lib/pageHead'
import { StatusPage } from '@/pages/status/StatusPage'

const content = statusContent.privacy

export const Route = createFileRoute('/kebijakan-privasi')({
  head: () => statusHead(content, '/kebijakan-privasi'),
  component: () => <StatusPage title={content.title} body={content.body} actions={content.actions} illustration="empty-transaction-history" />,
})
