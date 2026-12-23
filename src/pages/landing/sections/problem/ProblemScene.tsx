import { Illustration } from '@/components/illustration'
import { useScene } from '@/components/motion'
import styles from './ProblemScene.module.css'

/** Earlier, the light would be on before the desk is on screen. */
const HALF_VISIBLE = { threshold: 0.5 }

/** The owner at the desk after closing time. The lamp goes on when half of the picture is on screen. */
export function ProblemScene({ ambient }: { ambient: 'on' | 'off' }) {
  const { ref, scene } = useScene(HALF_VISIBLE)

  return (
    <div ref={ref} className={styles.frame} data-scene={scene} data-ambient={ambient}>
      <div className={styles.cord} />
      <Illustration
        name="problem-night"
        className={styles.art}
        layerClassName={{
          light: styles.light,
          'paper-1': styles.paper1,
          'paper-2': styles.paper2,
          'paper-3': styles.paper3,
        }}
      />
    </div>
  )
}
