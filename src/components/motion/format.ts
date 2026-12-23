const grouped = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 })

/** `1247000` to `Rp 1.247.000`, `-15000` to `−Rp 15.000`. The space does not break. */
export const formatRupiah = (value: number): string =>
  `${value < 0 ? '\u2212' : ''}Rp\u00a0${grouped.format(Math.abs(value))}`
