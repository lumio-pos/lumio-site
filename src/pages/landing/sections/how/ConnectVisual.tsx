import { useScene } from '@/components/motion'
import { Badge } from '@/components/ui/Badge'
import { Text } from '@/components/ui/Text'
import { howExamples } from '@/content/how'
import styles from './ConnectVisual.module.css'

/** Without the usual margin: the panel is empty until it starts, so it may not wait while it is in full view. */
const MOSTLY_VISIBLE = { threshold: 0.6, rootMargin: '0px' }

export function ConnectVisual() {
  const { ref, scene } = useScene(MOSTLY_VISIBLE)
  const { label, code, validity, connected } = howExamples.pairing

  return (
    <div ref={ref} data-scene={scene} className={styles.root}>
      <div className={styles.panel}>
        <Text variant="body-m" className={styles.secondary}>
          {label}
        </Text>
        <p className={styles.code}>{code}</p>
        <Text variant="body-m" className={styles.secondary}>
          {validity}
        </Text>
      </div>
      <Badge className={styles.badge}>
        {connected}
      </Badge>
    </div>
  )
}
