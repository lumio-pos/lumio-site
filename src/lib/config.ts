/** Everything that depends on where the site and the back office are hosted. */

const withoutTrailingSlash = (url: string | undefined) => (url ?? '').trim().replace(/\/+$/, '')

/** Public origin of this site, or an empty string when it is not known. */
export const siteUrl = withoutTrailingSlash(import.meta.env.VITE_SITE_URL)

const backofficeUrl = withoutTrailingSlash(import.meta.env.VITE_BACKOFFICE_URL)

/** Routes of the back office, from `src/routes` in the lumio-web repository. */
const backofficePaths = {
  register: '/sign-up',
  signIn: '/sign-in',
} as const

/** Address of a back office page, or undefined while the back office has no known address. */
export function backofficeHref(page: keyof typeof backofficePaths): string | undefined {
  return backofficeUrl ? backofficeUrl + backofficePaths[page] : undefined
}
