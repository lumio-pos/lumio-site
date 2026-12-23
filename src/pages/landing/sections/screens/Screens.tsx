import { Fragment, type ReactNode } from 'react'
import { Reveal } from '@/components/motion'
import { Container } from '@/components/ui/Container'
import { Text } from '@/components/ui/Text'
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
        <Reveal className={styles.header}>
          <Text as="h2" id={headingId} variant="heading">
            {screens.heading.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && (
                  <>
                    {' '}
                    <br />
                  </>
                )}
                {line}
              </Fragment>
            ))}
          </Text>
          <Text variant="lead" className={styles.lead}>
            {screens.lead}
          </Text>
        </Reveal>
        <ScreensShowcase />
        {children}
      </Container>
    </section>
  )
}
