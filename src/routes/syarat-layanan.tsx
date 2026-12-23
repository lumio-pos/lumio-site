import { createFileRoute } from '@tanstack/react-router'
import { statusContent } from '@/content/status'
import { statusHead } from '@/lib/pageHead'
import { StatusPage } from '@/pages/status/StatusPage'

const content = statusContent.terms

export const Route = createFileRoute('/syarat-layanan')({
  head: () => statusHead(content, '/syarat-layanan'),
  component: () => <StatusPage title={content.title} body={content.body} actions={content.actions} illustration="empty-transaction-history" />,
})
