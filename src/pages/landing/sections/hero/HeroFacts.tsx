import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { Text } from '@/components/ui/Text'
import { hero } from '@/content/hero'
import styles from './HeroFacts.module.css'

/** Cards on the front of the counter. The wide composition does not have them, as in Figma. */
export function HeroFacts() {
  return (
    <div className={styles.counter}>
      <Container as="ul" className={styles.facts}>
        {hero.facts.map((fact) => (
          <li key={fact.title} className={styles.fact}>
            <Icon name={fact.icon} />
            <div className={styles.text}>
              <Text variant="title-m">{fact.title}</Text>
              <Text variant="body-m">{fact.text}</Text>
            </div>
          </li>
        ))}
      </Container>
    </div>
  )
}
