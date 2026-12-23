import { createFileRoute } from '@tanstack/react-router'
import { site } from '@/content/site'
import { pageHead } from '@/lib/pageHead'
import { LandingPage } from '@/pages/landing/LandingPage'

export const Route = createFileRoute('/')({
  head: () => pageHead({ title: site.title, description: site.description, path: '/' }),
  component: LandingPage,
})
