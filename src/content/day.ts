import type { IllustrationName } from '@/components/illustration'

type DayMomentId = 'morning' | 'noon' | 'afternoon' | 'night'

export interface DayMoment {
  id: DayMomentId
  time: string
  /** The same time for the `datetime` attribute. */
  dateTime: string
  title: string
  text: string
  illustration: Extract<IllustrationName, `day-${DayMomentId}`>
}

export const day = {
  /** The line break counts on desktop. Smaller screens wrap by themselves. */
  title: 'Begini rasanya sehari\ntanpa nota tercecer.',
  lead: 'Dari buka sampai tutup, catatannya jadi sendiri sambil kasirmu bekerja.',
  /** For screen readers, not in Figma. The row scrolls sideways on phones. */
  carouselLabel: 'Begini rasanya sehari. Geser ke samping untuk jam berikutnya.',
  /** Said before each time, not in Figma. */
  timePrefix: 'Pukul',
} as const

export const dayMoments: readonly DayMoment[] = [
  {
    id: 'morning',
    time: '07.00',
    dateTime: '07:00',
    title: 'Buka tanpa ribet',
    text: 'Kasir masukkan PIN, catat modal awal, lalu langsung jualan.',
    illustration: 'day-morning',
  },
  {
    id: 'noon',
    time: '12.15',
    dateTime: '12:15',
    title: 'Antrean tetap jalan',
    text: 'Pesanan, catatan, dan pembayaran selesai di satu layar.',
    illustration: 'day-noon',
  },
  {
    id: 'afternoon',
    time: '15.40',
    dateTime: '15:40',
    title: 'Kamu boleh tidak di toko',
    // U+2060 after the hyphen keeps "HP-mu" on one line. It is invisible.
    text: 'Penjualan tiap outlet masuk ke HP-\u2060mu selagi toko buka.',
    illustration: 'day-afternoon',
  },
  {
    id: 'night',
    time: '21.30',
    dateTime: '21:30',
    title: 'Pulang tanpa bawa nota',
    text: 'Laporan shift sudah jadi, lengkap dengan selisih kas.',
    illustration: 'day-night',
  },
]
