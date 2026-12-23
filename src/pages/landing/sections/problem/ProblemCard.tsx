import { useScene } from '@/components/motion'
import { Icon } from '@/components/ui/Icon'
import { Text } from '@/components/ui/Text'
import type { problem } from '@/content/problem'
import styles from './ProblemCard.module.css'

type ProblemCardProps = (typeof problem.pairs)[number] & { index: number }

/** One card in two halves: the problem on top, the solution below, the check mark on the seam. */
export function ProblemCard({ problem, solution, index }: ProblemCardProps) {
  // On the lower half, so its top edge, where the check mark sits, starts the scene.
  const { ref, scene } = useScene()

  return (
    <li className={styles.card} style={{ '--index': index }}>
      <Text variant="title-m" className={styles.problem}>
        {problem}
      </Text>
      <div ref={ref} className={styles.solution} data-scene={scene}>
        <span className={styles.check}>
          <Icon name="Check" />
        </span>
        <Text as="h3" variant="subheading">
          {solution.title}
        </Text>
        <Text variant="body-l" className={styles.text}>
          {solution.text}
        </Text>
      </div>
    </li>
  )
}
