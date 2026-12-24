import { monthlyPrice, signUpNote, yearlyPrice } from '@/content/offer'

/** On the receipt an amount stays on one line. */
const onOneLine = (price: string) => price.replace(' ', '\u00a0')

export interface ReceiptLine {
  label: string
  value: string
}

export const finalCta = {
  /** The line breaks count from the tablet layout on. On mobile the text wraps by itself. */
  heading: 'Besok pagi,\nbuka toko\ndengan Lumio.',
  lead: 'Coba semua fitur selama 30\u00a0hari. Kalau tidak cocok, berhenti saja. Tidak ada uang yang ditarik otomatis.',
  /** Figma has a different note on each size. */
  note: {
    mobile: signUpNote,
    desktop: 'Tanpa kartu kredit. Daftar dengan email dan nama usaha.',
  },
} as const

export const receipt = {
  /** For screen readers, not in Figma. The link "Harga" leads here, and the heading does not say so. */
  heading: 'Rincian harga',
  title: 'Lumio',
  subtitle: 'Masa coba 30 hari, semua fitur',
  included: [
    { label: 'Kasir di tablet', value: 'termasuk' },
    { label: 'Aplikasi pemilik di HP', value: 'termasuk' },
    { label: 'Pengaturan di web', value: 'termasuk' },
    { label: 'Stok, shift, dan laporan', value: 'termasuk' },
  ],
  afterTrial: {
    title: 'Setelah 30 hari, per outlet',
    prices: [
      { label: 'Bulanan', value: onOneLine(monthlyPrice) },
      { label: 'Tahunan, hemat 2 bulan', value: onOneLine(yearlyPrice) },
    ],
  },
  total: { label: 'Total hari ini', value: 'Rp\u00a00' },
} as const satisfies {
  heading: string
  title: string
  subtitle: string
  included: readonly ReceiptLine[]
  afterTrial: { title: string; prices: readonly ReceiptLine[] }
  total: ReceiptLine
}
