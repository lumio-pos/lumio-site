import { useAmbient } from '@/components/motion'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { Text } from '@/components/ui/Text'
import { hero } from '@/content/hero'
import { trialCta } from '@/content/navigation'
import styles from './Hero.module.css'
import { HeroFacts } from './HeroFacts'
import { CompactScene, WideScene } from './HeroScene'

const headingId = 'hero-heading'

export function Hero() {
  const { ref, ambient } = useAmbient()
  return (
    // The sticky call to action stays away while the buttons of the hero are on screen.
    <section ref={ref} data-sticky-cta="hide" data-ambient={ambient} aria-labelledby={headingId} className={styles.hero}>
      <WideScene />
      <Container className={styles.content}>
        <div className={styles.copy}>
          <Text as="h1" id={headingId} variant="display" className={styles.title}>
            {hero.title}
          </Text>
          <Text variant="lead">{hero.lead}</Text>
        </div>
        <div className={styles.actions}>
          <ButtonLink {...trialCta.link} size="large">
            {trialCta.label}
          </ButtonLink>
          <ButtonLink {...hero.secondaryAction.link} size="large" variant="secondary">
            {hero.secondaryAction.label}
          </ButtonLink>
        </div>
        <Text variant="body-m" className={styles.note}>
          {hero.note}
        </Text>
      </Container>
      <CompactScene />
      <HeroFacts />
    </section>
  )
}
