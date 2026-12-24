import type { IconName } from '@/components/ui/Icon'
import { howToStartLink, type NavItem } from '@/content/navigation'
import { monthlyPrice, signUpNote } from '@/content/offer'

interface HeroFact {
  icon: IconName
  title: string
  text: string
}

export const hero = {
  /** The line breaks are part of the design, on every screen size. */
  title: 'Toko ramai,\nhitungan\ntetap beres.',
  lead: 'Aplikasi kasir untuk kedai kopi, rumah makan, dan toko. Pesanan, pembayaran, stok, dan laporan tercatat di satu tempat, juga saat internet mati.',
  secondaryAction: { label: 'Lihat cara mulainya', link: howToStartLink } satisfies NavItem,
  /** Only in the mobile design. */
  note: signUpNote,
  /** Only in the mobile design. */
  facts: [
    { icon: 'WifiSlash', title: 'Tetap jualan saat offline', text: 'Sampai 7 hari, lalu data terkirim sendiri' },
    { icon: 'Money', title: 'Tunai, QRIS, kartu, transfer', text: 'Bisa digabung dalam satu transaksi' },
    { icon: 'CheckCircle', title: 'Satu harga, semua fitur', text: `${monthlyPrice} per outlet per bulan` },
  ] satisfies readonly HeroFact[],
} as const
