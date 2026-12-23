import { site } from '@/content/site'
import { siteUrl } from '@/lib/config'

interface PageHead {
  title: string
  description: string
  /** Path for the canonical URL. Leave it out when the page has no address of its own. */
  path?: string
  noindex?: boolean
}

/** Title, description, canonical and Open Graph tags, in the shape of a route's `head`. */
export function pageHead({ title, description, path, noindex = false }: PageHead) {
  // Canonical, og:url and og:image must be absolute, so they are left out until the origin is known.
  const url = siteUrl && path ? new URL(path, siteUrl).href : undefined
  const { shareImage } = site

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      ...(noindex ? [{ name: 'robots', content: 'noindex' }] : []),
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:locale', content: site.locale },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      ...(url ? [{ property: 'og:url', content: url }] : []),
      ...(siteUrl
        ? [
            { property: 'og:image', content: new URL(shareImage.path, siteUrl).href },
            { property: 'og:image:width', content: String(shareImage.width) },
            { property: 'og:image:height', content: String(shareImage.height) },
            { property: 'og:image:alt', content: shareImage.alt },
          ]
        : []),
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: url ? [{ rel: 'canonical', href: url }] : [],
  }
}

/** Head of a page without a Figma design. Search engines should not list these. */
export function statusHead(content: { pageName: string; body: string }, path?: string) {
  return pageHead({ title: `${content.pageName} | ${site.name}`, description: content.body, path, noindex: true })
}
