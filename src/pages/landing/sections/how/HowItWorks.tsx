import type { ComponentType } from 'react'
import { Illustration } from '@/components/illustration'
import { Reveal, useScene } from '@/components/motion'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { Text } from '@/components/ui/Text'
import { how, howSteps, type HowStepId } from '@/content/how'
import { sectionIds, trialCta } from '@/content/navigation'
import { ConnectVisual } from './ConnectVisual'
import styles from './HowItWorks.module.css'
import { ProductsVisual } from './ProductsVisual'
import { RegisterVisual } from './RegisterVisual'

const visuals: Record<HowStepId, ComponentType> = {
  register: RegisterVisual,
  products: ProductsVisual,
  connect: ConnectVisual,
}

const headingId = 'how-heading'

export function HowItWorks() {
  const { ref, scene } = useScene<HTMLOListElement>()

  return (
    <section id={sectionIds.howToStart} aria-labelledby={headingId} className={styles.section}>
      <Container className={styles.layout}>
        <div className={styles.intro}>
          <Text as="h2" variant="heading" id={headingId}>
            {how.title}
          </Text>
          <Text variant="lead" className={styles.secondary}>
            {how.lead}
          </Text>
        </div>

        <ol ref={ref} data-scene={scene} className={styles.steps}>
          {howSteps.map((step, index) => {
            const Visual = visuals[step.id]
            return (
              <li key={step.id} className={styles.step}>
                <Text as="span" variant="title-l" className={styles.number}>
                  <span className="visually-hidden">{how.stepPrefix} </span>
                  {index + 1}
                </Text>
                <div className={styles.text}>
                  <Text as="h3" variant="subheading">
                    {step.title}
                  </Text>
                  <Text variant="body-l" className={styles.secondary}>
                    {step.text}
                  </Text>
                </div>
                {/* Read piece by piece, the example would sound like real data. */}
                <p className="visually-hidden">{step.pictureAlt}</p>
                <Reveal className={styles.visual} aria-hidden>
                  <Visual />
                </Reveal>
              </li>
            )
          })}
        </ol>

        <ButtonLink {...trialCta.link} size="large" className={styles.action}>
          {trialCta.label}
        </ButtonLink>

        <Illustration name="back-office-login" className={styles.illustration} />
      </Container>
    </section>
  )
}
