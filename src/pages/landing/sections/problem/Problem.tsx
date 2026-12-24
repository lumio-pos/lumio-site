import { useAmbient } from '@/components/motion'
import { Container } from '@/components/ui/Container'
import { SectionIntro } from '@/components/ui/SectionIntro'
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
          <SectionIntro
            headingId={headingId}
            heading={problem.heading}
            lead={problem.lead}
            leadClassName={styles.lead}
          />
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
