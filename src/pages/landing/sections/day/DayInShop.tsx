import { useAmbient } from '@/components/motion'
import { Container } from '@/components/ui/Container'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { day, dayMoments } from '@/content/day'
import { sectionIds } from '@/content/navigation'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import styles from './DayInShop.module.css'
import { DayPanel } from './DayPanel'

const headingId = 'day-heading'

/** Below the tablet breakpoint in DayInShop.module.css, where the panels scroll sideways. */
const CAROUSEL = '(width < 48rem)'

export function DayInShop() {
  const { ref, ambient } = useAmbient()
  // Only a row that scrolls may be a keyboard stop, and CSS cannot set `tabindex`.
  const isCarousel = useMediaQuery(CAROUSEL)

  return (
    <section ref={ref} id={sectionIds.day} aria-labelledby={headingId} data-ambient={ambient} className={styles.section}>
      <Container>
        <div className={styles.header}>
          <SectionIntro
            headingId={headingId}
            heading={day.title}
            lead={day.lead}
            headingClassName={styles.title}
            leadClassName={styles.lead}
          />
        </div>
      </Container>

      <div
        className={styles.scroller}
        {...(isCarousel && { role: 'group', tabIndex: 0, 'aria-label': day.carouselLabel })}
      >
        <ol className={styles.panels}>
          {dayMoments.map((moment) => (
            <DayPanel key={moment.id} moment={moment} />
          ))}
        </ol>
      </div>
    </section>
  )
}
