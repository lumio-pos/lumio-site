import type { FileRouteTypes } from '@/routeTree.gen'

/** Ids of the landing page sections that links point to. The sections use these as their `id`. */
export const sectionIds = {
  features: 'fitur',
  day: 'sehari-di-toko',
  howToStart: 'cara-mulai',
  pricing: 'harga',
} as const

type SectionId = (typeof sectionIds)[keyof typeof sectionIds]

/** Every page a link can point to. `/$` is the not-found page. */
type SitePath = Exclude<FileRouteTypes['to'], '/$'>

/** Props for the router's `Link`: `<Link {...item.link}>{item.label}</Link>`. */
interface SiteLink {
  to: SitePath
  hash?: SectionId
  /** Without these, every link to a landing section counts as the current page. */
  activeOptions: { exact: true; includeHash: boolean }
}

export interface NavItem {
  label: string
  link: SiteLink
}

export interface NavGroup {
  title: string
  items: readonly NavItem[]
}

const page = (to: SitePath): SiteLink => ({ to, activeOptions: { exact: true, includeHash: false } })
const section = (hash: SectionId): SiteLink => ({ to: '/', hash, activeOptions: { exact: true, includeHash: true } })

export const homeLink = page('/')
const registerLink = page('/daftar')
export const howToStartLink = section(sectionIds.howToStart)

/** Header, mobile menu, and the first footer group. */
export const productNav: readonly NavItem[] = [
  { label: 'Fitur', link: section(sectionIds.features) },
  { label: 'Sehari di toko', link: section(sectionIds.day) },
  { label: 'Cara mulai', link: howToStartLink },
  { label: 'Harga', link: section(sectionIds.pricing) },
]

export const signInNav: NavItem = { label: 'Masuk', link: page('/masuk') }

/** The button at the end of the landing page. A screen reader gets the longer name. */
export const backToTop = { label: 'Ke atas', accessibleName: 'Kembali ke atas' }

/** The button in the header. */
export const headerCta: NavItem = { label: 'Coba gratis', link: registerLink }

/** The main call to action: hero, how it works, final section, and the sticky bar on small screens. */
export const trialCta: NavItem = { label: 'Coba gratis 30 hari', link: registerLink }

export const footerNav: readonly NavGroup[] = [
  { title: 'Produk', items: productNav },
  { title: 'Akun', items: [{ label: 'Daftar', link: registerLink }, signInNav] },
  {
    title: 'Ketentuan',
    items: [
      { label: 'Syarat layanan', link: page('/syarat-layanan') },
      { label: 'Kebijakan privasi', link: page('/kebijakan-privasi') },
    ],
  },
]
