import { monthlyPrice } from '@/content/offer'

export const site = {
  name: 'Lumio',
  /** Browser tab and search title of the landing page. It starts with the words that people search for. */
  title: 'Aplikasi kasir untuk kedai kopi, rumah makan, dan toko | Lumio',
  /** Footer line in Figma. */
  tagline: 'Aplikasi kasir untuk kedai kopi, rumah makan, dan toko.',
  /** Under the title in search results and link previews. Search engines cut it off after about 155 characters. */
  description: `Catat pesanan, stok, pembayaran tunai dan QRIS di satu aplikasi kasir, juga saat internet mati. Coba gratis 30 hari, lalu ${monthlyPrice} per outlet per bulan.`,
  /** Picture in link previews. */
  shareImage: {
    path: '/og-image.png',
    width: 1200,
    height: 630,
    alt: 'Toko ramai, hitungan tetap beres. Kasir menyerahkan kopi kepada pembeli, di sebelah tablet dengan aplikasi Lumio.',
  },
  copyright: '© 2026 Lumio',
  locale: 'id_ID',
} as const
