import { howToStartLink, type NavItem } from '@/content/navigation'
import { signUpNote } from '@/content/offer'

export const hero = {
  /** The line breaks are part of the design, on every screen size. */
  title: 'Toko ramai,\nhitungan\ntetap beres.',
  lead: 'Aplikasi kasir untuk kedai kopi, rumah makan, dan toko. Pesanan, pembayaran, stok, dan laporan tercatat di satu tempat, juga saat internet mati.',
  secondaryAction: { label: 'Lihat cara mulainya', link: howToStartLink } satisfies NavItem,
  /** Only in the mobile design. */
  note: signUpNote,
  /** The names of the button that stops the moving scene. */
  animation: { pause: 'Jeda animasi', play: 'Putar animasi' },
} as const
