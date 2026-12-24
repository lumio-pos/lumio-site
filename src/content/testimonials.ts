export interface Testimonial {
  quote: string
  /** The owner who said it. */
  name: string
  business: string
  city: string
  /** Square photo, at least 96 px. Import the file from `src/assets`. */
  photo: string
}

export const testimonialsIntro = {
  heading: 'Cerita dari meja kasir mereka.',
  lead: 'Pemilik usaha yang sudah membuka dan menutup toko dengan Lumio.',
} as const

/**
 * Empty until after launch, and the section does not render while it is empty.
 *
 * Rule from Figma (page "Social proof with testimonials"): add only real quotes, names and photos that the
 * merchant has approved in writing. Never placeholders, never examples.
 * The layout is made for three, shown below "Cek sendiri".
 */
export const testimonials: readonly Testimonial[] = []
