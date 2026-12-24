import { RevealGroup } from '@/components/motion'
import { Container } from '@/components/ui/Container'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { Text } from '@/components/ui/Text'
import { testimonials, testimonialsIntro, type Testimonial } from '@/content/testimonials'
import styles from './Testimonials.module.css'

const headingId = 'testimonials-heading'

/** Renders nothing until `content/testimonials.ts` has approved entries. */
export function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <section aria-labelledby={headingId} className={styles.section}>
      <Container className={styles.header}>
        <SectionIntro
          headingId={headingId}
          heading={testimonialsIntro.heading}
          lead={testimonialsIntro.lead}
          leadClassName={styles.secondary}
        />
      </Container>
      <div className={styles.rail} />
      <Container>
        <RevealGroup className={styles.tickets}>
          {testimonials.map((item) => (
            <li key={`${item.name}, ${item.business}`} className={styles.item}>
              <Ticket {...item} />
            </li>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}

function Ticket({ quote, name, business, city, photo }: Testimonial) {
  return (
    <figure className={styles.ticket}>
      <blockquote>
        <Text variant="lead" className={styles.quote}>
          {quote}
        </Text>
      </blockquote>
      <figcaption className={styles.person}>
        <img src={photo} alt="" width={48} height={48} loading="lazy" className={styles.photo} />
        <div className={styles.names}>
          <Text variant="label">{name}</Text>
          <Text variant="body-m" className={styles.secondary}>
            {business}, {city}
          </Text>
        </div>
      </figcaption>
    </figure>
  )
}
