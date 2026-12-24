/** The four feature cards in the lower half of "Features". */
export const offlineModule = {
  title: 'Internet mati seminggu pun, kasir tetap jalan.',
  body: 'Transaksi disimpan di tablet dan terkirim sendiri begitu tersambung lagi. Lewat 7 hari, tablet mengunci sampai online.',
  /** Said before the picture, so its numbers are not taken for real ones. Not in Figma. */
  example: 'Contoh satu minggu tanpa internet:',
  /** Visible in the small layout. In the large one every receipt carries the unit. */
  caption: 'Jumlah transaksi tersimpan per hari',
  unit: 'transaksi',
  /** `paper` is the height of the receipt in Figma. It follows the count, rounded by hand. */
  days: [
    { day: 'Senin', short: 'Sen', count: 42, paper: { small: 92, large: 156 } },
    { day: 'Selasa', short: 'Sel', count: 38, paper: { small: 86, large: 146 } },
    { day: 'Rabu', short: 'Rab', count: 51, paper: { small: 104, large: 172 } },
    { day: 'Kamis', short: 'Kam', count: 47, paper: { small: 98, large: 164 } },
    { day: 'Jumat', short: 'Jum', count: 63, paper: { small: 120, large: 196 } },
    { day: 'Sabtu', short: 'Sab', count: 88, paper: { small: 156, large: 248 } },
    { day: 'Minggu', short: 'Min', count: 74, paper: { small: 138, large: 220 } },
  ],
} as const

export const cashModule = {
  title: 'Uang di laci cocok atau tidak, langsung tahu.',
  body: 'Kamu tinggal menghitung uangnya. Lumio yang mencocokkan dengan penjualan tunai, refund, dan kas keluar.',
  example: 'Contoh hasil tutup shift:',
  expected: { label: 'Seharusnya ada', amount: 1_247_000 },
  counted: { label: 'Dihitung', amount: 1_232_000 },
  difference: { label: 'Selisih', amount: -15_000 },
  warning: 'Kas kurang. Hitung ulang dulu.',
} as const

export const recipeModule = {
  title: 'Satu gelas terjual, bahannya ikut berkurang.',
  body: 'Tulis resepnya sekali. Stok kopi, susu, dan gula terpotong sesuai takaran.',
  example: 'Contoh stok setelah satu gelas terjual:',
  ingredients: [
    { name: 'Espresso 30 ml', left: 'Sisa 1,8 liter' },
    { name: 'Susu segar 120 ml', left: 'Sisa 2,4 liter' },
    { name: 'Gula aren 20 ml', left: 'Sisa 3,1 liter' },
  ],
} as const

export const staffModule = {
  title: 'Setiap staf masuk dengan PIN sendiri.',
  body: 'Kamu yang menentukan siapa boleh memberi diskon atau refund, dan setiap transaksi tercatat atas nama kasirnya.',
  /** Text alternative of the picture. Not in Figma. True for both sizes, so it does not count the tiles. */
  pictureAlt: 'Layar masuk kasir: staf memilih namanya, lalu mengetik PIN enam angka.',
  /** `wideOnly`: Figma shows this tile on desktop and not on mobile. */
  staff: [
    { initials: 'RM', name: 'Rina Marlina', role: 'Kasir', wideOnly: false },
    { initials: 'BS', name: 'Budi Santoso', role: 'Kasir', wideOnly: true },
    { initials: 'DL', name: 'Dewi Lestari', role: 'Manajer', wideOnly: false },
  ],
  pin: { owner: 'PIN Rina Marlina', length: 6, filled: 4 },
} as const
