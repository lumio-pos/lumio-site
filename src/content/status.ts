import { homeLink, howToStartLink, type NavItem } from '@/content/navigation'

/** Copy of the pages without a Figma design. */
interface StatusContent {
  /** Name of the page in the browser tab. */
  pageName: string
  title: string
  body: string
  actions: readonly NavItem[]
}

const backHome: NavItem = { label: 'Kembali ke beranda', link: homeLink }

export const statusContent = {
  register: {
    pageName: 'Daftar',
    title: 'Pendaftaran belum dibuka.',
    body: 'Kamu belum bisa membuat akun lewat situs ini. Sambil menunggu, lihat dulu cara mulainya.',
    actions: [{ label: 'Lihat cara mulainya', link: howToStartLink }, backHome],
  },
  signIn: {
    pageName: 'Masuk',
    title: 'Halaman masuk belum dibuka.',
    body: 'Kamu belum bisa masuk ke akun lewat situs ini. Kembali dulu ke beranda untuk mengenal Lumio.',
    actions: [backHome],
  },
  terms: {
    pageName: 'Syarat layanan',
    title: 'Syarat layanan sedang ditulis.',
    body: 'Syaratnya belum bisa kamu baca di sini. Kembali dulu ke beranda.',
    actions: [backHome],
  },
  privacy: {
    pageName: 'Kebijakan privasi',
    title: 'Kebijakan privasi sedang ditulis.',
    body: 'Kebijakannya belum bisa kamu baca di sini. Kembali dulu ke beranda.',
    actions: [backHome],
  },
  notFound: {
    pageName: 'Halaman tidak ditemukan',
    title: 'Halaman ini tidak ada.',
    body: 'Alamatnya mungkin salah ketik, atau halamannya sudah dipindah. Periksa lagi alamatnya, atau kembali ke beranda.',
    actions: [backHome],
  },
} as const satisfies Record<string, StatusContent>

export const errorContent = {
  title: 'Halaman ini gagal dibuka.',
  body: 'Coba lagi dulu. Kalau masih gagal, kembali ke beranda.',
  retry: 'Coba lagi',
  actions: [backHome],
} as const
