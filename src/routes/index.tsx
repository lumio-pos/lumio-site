import { createFileRoute } from '@tanstack/react-router'
import { site } from '@/content/site'
import { siteUrl } from '@/lib/config'
import { pageHead } from '@/lib/pageHead'
import { structuredData } from '@/lib/structuredData'
import { LandingPage } from '@/pages/landing/LandingPage'

export const Route = createFileRoute('/')({
  head: () =>
    pageHead({
      title: site.title,
      description: site.description,
      path: '/',
      jsonLd: siteUrl ? structuredData(siteUrl) : undefined,
    }),
  component: LandingPage,
})
