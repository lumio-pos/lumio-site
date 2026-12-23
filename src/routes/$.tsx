import { createFileRoute } from '@tanstack/react-router'
import { statusContent } from '@/content/status'
import { statusHead } from '@/lib/pageHead'
import { NotFoundPage } from '@/pages/status/NotFoundPage'

// A catch-all route instead of only a not-found component, so the page has its own title and `noindex`.
export const Route = createFileRoute('/$')({
  head: () => statusHead(statusContent.notFound),
  component: NotFoundPage,
})
