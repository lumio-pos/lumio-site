import { monthlyPrice, yearlyPrice } from '@/content/offer'
import { site } from '@/content/site'

/**
 * Tells search engines who Lumio is and what it costs, in the words of schema.org. It may only say what
 * the landing page says too. There are no ratings, because the page has no reviews.
 */
export function structuredData(siteUrl: string) {
  const url = new URL('/', siteUrl).href
  const organization = { '@id': `${url}#organization` }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...organization,
        '@type': 'Organization',
        name: site.name,
        url,
        logo: new URL('/apple-touch-icon.png', siteUrl).href,
      },
      { '@type': 'WebSite', name: site.name, url, inLanguage: 'id', publisher: organization },
      {
        '@type': 'SoftwareApplication',
        name: site.name,
        url,
        description: site.description,
        applicationCategory: 'BusinessApplication',
        publisher: organization,
        offers: [offer('Bulanan, per outlet', monthlyPrice, 'MON'), offer('Tahunan, per outlet', yearlyPrice, 'ANN')],
      },
    ],
  }
}

/** `unitCode` is the period that the price is for: MON is a month, ANN a year. */
function offer(name: string, text: string, unitCode: 'MON' | 'ANN') {
  const amount = { price: Number(text.replace(/\D/g, '')), priceCurrency: 'IDR' }
  return {
    '@type': 'Offer',
    name,
    ...amount,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      ...amount,
      referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode },
    },
  }
}
