import { monthlyPrice } from '@/content/offer'

export interface ProofClaim {
  figure: string
  claim: string
  /** How the reader can check the claim. */
  check: string
}

export const proof = {
  /** The line break counts from the tablet layout on. On mobile the text wraps by itself. */
  heading: 'Jangan percaya dulu.\nCek sendiri.',
  lead: 'Lumio masih baru, jadi kami tidak memintamu percaya pada janji. Ini empat hal yang kami sampaikan, lengkap dengan cara mengeceknya.',
  checkLabel: 'Cara ceknya',
} as const

export const proofClaims: readonly ProofClaim[] = [
  {
    figure: '30 hari',
    claim: 'Semua fitur terbuka sejak hari pertama, tanpa kartu kredit.',
    check: 'Daftar, lalu lihat tanggal akhir masa coba di menu Langganan.',
  },
  {
    figure: '7 hari',
    claim: 'Kasir tetap bisa menjual tanpa internet sama sekali.',
    check: 'Matikan Wi-Fi tablet, lalu buat satu transaksi.',
  },
  {
    // With large or widely spaced text the figure may wrap after "Rp", never inside the number.
    figure: monthlyPrice,
    claim: 'Per outlet per bulan. Hanya ada satu paket, semua fitur termasuk.',
    check: 'Buka menu Langganan. Harganya sama dengan di halaman ini.',
  },
  {
    figure: 'Datamu',
    claim: 'Laporan bisa kamu unduh kapan saja, dan tetap bisa dibuka kalau langganan berhenti.',
    check: 'Buka Laporan, lalu tekan Unduh CSV.',
  },
]
