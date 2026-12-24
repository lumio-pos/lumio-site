import type { IllustrationName } from '@/components/illustration'

export type HowStepId = 'register' | 'products' | 'connect'

interface HowStep {
  id: HowStepId
  title: string
  text: string
  /** Text alternative of the picture, which shows `howExamples`. Not in Figma. */
  pictureAlt: string
}

export const how = {
  title: 'Siap jualan dalam tiga langkah.',
  lead: 'Semuanya kamu atur sendiri lewat web, tanpa menunggu teknisi datang.',
  /** Said before the number of a step, not in Figma. */
  stepPrefix: 'Langkah',
} as const

export const howSteps: readonly HowStep[] = [
  {
    id: 'register',
    title: 'Daftarkan usahamu',
    text: 'Isi nama usaha, email, dan kata sandi. Masa coba 30\u00a0hari langsung berjalan.',
    pictureAlt: 'Contoh isian: nama usaha Kopi Senja, email halo@kopisenja.example.',
  },
  {
    id: 'products',
    title: 'Isi produk dan staf',
    text: 'Tambahkan produk, harga, dan foto. Beri setiap staf PIN sendiri.',
    pictureAlt: 'Contoh daftar produk: Es Kopi Susu Rp\u00a022.000, Croissant Rp\u00a028.000, Kentang Goreng Rp\u00a022.000.',
  },
  {
    id: 'connect',
    title: 'Hubungkan tablet',
    text: 'Ketik kode dari web di tablet kasir. Begitu data toko terunduh, kasir siap dipakai.',
    pictureAlt: 'Contoh: kode dari web berlaku 10 menit. Setelah kodenya diketik di tablet, muncul tulisan "Kasir A terhubung".',
  },
]

/** What the small pictures of the product show. */
export const howExamples = {
  fields: [
    { label: 'Nama usaha', value: 'Kopi Senja' },
    { label: 'Email', value: 'halo@kopisenja.example' },
  ],
  products: [
    { name: 'Es Kopi Susu', price: 'Rp\u00a022.000', illustration: 'product-iced-coffee' },
    { name: 'Croissant', price: 'Rp\u00a028.000', illustration: 'product-croissant' },
    { name: 'Kentang Goreng', price: 'Rp\u00a022.000', illustration: 'product-fries' },
  ] satisfies readonly { name: string; price: string; illustration: IllustrationName }[],
  pairing: {
    label: 'Kode hubungkan tablet',
    code: 'K7QM-2XRT9A',
    validity: 'Berlaku 10 menit',
    connected: 'Kasir A terhubung',
  },
} as const
