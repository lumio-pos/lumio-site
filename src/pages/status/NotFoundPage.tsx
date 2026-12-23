import { statusContent } from '@/content/status'
import { StatusPage } from '@/pages/status/StatusPage'

const { title, body, actions } = statusContent.notFound

export function NotFoundPage() {
  return <StatusPage title={title} body={body} actions={actions} illustration="no-search-results" />
}
