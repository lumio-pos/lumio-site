import { useAmbient } from '@/components/motion'
import { Container } from '@/components/ui/Container'
import { Text } from '@/components/ui/Text'
import { problem } from '@/content/problem'
import { ProblemCard } from './ProblemCard'
import { ProblemScene } from './ProblemScene'
import styles from './Problem.module.css'

const headingId = 'problem-heading'

export function Problem() {
  const { ref, ambient } = useAmbient()

  return (
    <section ref={ref} aria-labelledby={headingId} className={styles.section}>
      <Container className={styles.story}>
        <div className={styles.text}>
          <Text as="h2" id={headingId} variant="heading">
            {problem.heading}
          </Text>
          <Text variant="lead" className={styles.lead}>
            {problem.lead}
          </Text>
        </div>
        <ProblemScene ambient={ambient} />
      </Container>

      <div className={styles.answers}>
        <ul className={styles.cards}>
          {problem.pairs.map((pair, index) => (
            <ProblemCard key={pair.solution.title} {...pair} index={index} />
          ))}
        </ul>
      </div>
    </section>
  )
}
