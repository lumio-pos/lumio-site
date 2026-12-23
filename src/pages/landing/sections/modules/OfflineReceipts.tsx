import { useId } from 'react'
import { useScene } from '@/components/motion'
import { Text } from '@/components/ui/Text'
import { offlineModule } from '@/content/modules'
import styles from './OfflineReceipts.module.css'

/** Pixels in Figma, rem on the page, so the paper grows with the text on it. */
const rem = (px: number) => `${px / 16}rem`

/** Seven receipts, one per day without internet. The busier the day, the longer the paper. */
export function OfflineReceipts() {
  const captionId = useId()
  const { ref, scene } = useScene<HTMLOListElement>({ threshold: 0.25 })
  const { days, unit, caption } = offlineModule

  return (
    <div className={styles.root}>
      <ol ref={ref} className={styles.receipts} data-scene={scene} aria-labelledby={captionId}>
        {days.map(({ day, short, count, paper }, index) => (
          <li
            key={day}
            className={styles.receipt}
            style={{ '--small': rem(paper.small), '--large': rem(paper.large), '--index': index }}
          >
            <span className="visually-hidden">{`${day}, ${count} ${unit}`}</span>
            <span className={styles.print} aria-hidden="true">
              <Text as="span" variant="caption" className={styles.quiet}>
                {short}
              </Text>
              <span className={styles.count}>{count}</span>
              <Text as="span" variant="caption" className={styles.unit}>
                {unit}
              </Text>
            </span>
          </li>
        ))}
      </ol>
      <Text variant="body-m" id={captionId} className={styles.caption}>
        {caption}
      </Text>
    </div>
  )
}
