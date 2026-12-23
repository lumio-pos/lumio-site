import type { IconName } from '@/components/ui/Icon'

export type ScreenId = 'tablet' | 'web' | 'phone'

interface ScreenCaption {
  id: ScreenId
  icon: IconName
  title: string
  text: string
  /** Text alternative of the screen. Not in Figma. */
  screenAlt: string
}

export const screens = {
  /** Two lines, broken by hand in Figma. */
  heading: ['Tiga layar,', 'satu catatan.'],
  lead: 'Kasir menjual dari tablet, kamu memantau dari HP, dan toko diatur lewat web. Semuanya membaca data yang sama.',
  /** What a press on a caption does, after its title. For screen readers, not in Figma. */
  bringToFront: 'tampilkan di depan',
  /** Desktop order. On mobile the phone comes before the web. */
  captions: [
    {
      id: 'tablet',
      icon: 'DeviceTablet',
      title: 'Kasir di tablet',
      text: 'Pilih produk, terima pembayaran, cetak struk.',
      screenAlt: 'Layar kasir: foto dan harga produk di kiri, pesanan dan tombol bayar di kanan.',
    },
    {
      id: 'web',
      icon: 'ChartBar',
      title: 'Pengaturan di web',
      text: 'Atur produk, stok, staf, dan baca laporan.',
      screenAlt: 'Layar web: penjualan hari ini, grafik tujuh hari terakhir, dan hal yang perlu dicek.',
    },
    {
      id: 'phone',
      icon: 'Storefront',
      title: 'Pemilik di HP',
      text: 'Lihat penjualan tiap outlet selagi toko buka.',
      screenAlt: 'Layar HP pemilik: penjualan hari ini, stok yang menipis, dan penjualan tiap outlet.',
    },
  ],
} as const satisfies { heading: readonly string[]; lead: string; bringToFront: string; captions: readonly ScreenCaption[] }
