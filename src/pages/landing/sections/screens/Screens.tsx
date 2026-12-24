import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { sectionIds } from '@/content/navigation'
import { screens } from '@/content/screens'
import { ScreensShowcase } from './ScreensShowcase'
import styles from './Screens.module.css'

const headingId = 'features-heading'

/** The upper half of "Features". `children` are the feature cards below the captions. */
export function Screens({ children }: { children: ReactNode }) {
  return (
    <section id={sectionIds.features} aria-labelledby={headingId} className={styles.section}>
      <Container className={styles.blocks}>
        <div className={styles.header}>
          <SectionIntro
            headingId={headingId}
            heading={screens.heading}
            lead={screens.lead}
            headingClassName={styles.heading}
            leadClassName={styles.lead}
          />
        </div>
        <ScreensShowcase />
        {children}
      </Container>
    </section>
  )
}
