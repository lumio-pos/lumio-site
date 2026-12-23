interface ProblemPair {
  problem: string
  solution: { title: string; text: string }
}

export const problem = {
  heading: 'Yang bikin capek bukan jualannya, tapi hitungannya.',
  lead: 'Toko sudah tutup, tapi nota masih menumpuk dan uang di laci belum cocok. Kalau malammu sering begini, Lumio dibuat untukmu.',
  pairs: [
    {
      problem: 'Uang di laci kurang, entah di mana selisihnya.',
      solution: {
        title: 'Selisih kas ketahuan',
        text: 'Saat tutup shift, Lumio membandingkan uang yang kamu hitung dengan yang seharusnya ada.',
      },
    },
    {
      problem: 'Internet putus pas antrean lagi panjang.',
      solution: {
        title: 'Kasir jalan terus',
        text: 'Transaksi tersimpan di tablet sampai 7 hari, lalu terkirim sendiri begitu tersambung lagi.',
      },
    },
    {
      problem: 'Susu habis baru ketahuan waktu ada yang pesan.',
      solution: {
        title: 'Tahu sebelum kehabisan',
        text: 'Stok bahan berkurang setiap ada penjualan, dan kamu diberi tahu saat mulai menipis.',
      },
    },
  ],
} as const satisfies { heading: string; lead: string; pairs: readonly ProblemPair[] }
