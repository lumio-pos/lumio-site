import { CountUp, formatRupiah, useScene } from '@/components/motion'
import { StatusBanner } from '@/components/ui/StatusBanner'
import { Text } from '@/components/ui/Text'
import { cashModule } from '@/content/modules'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { classNames } from '@/lib/classNames'
import styles from './CashPanel.module.css'

/** The desktop breakpoint, where the receipts and this panel stand next to each other. */
const SHARES_ROW = '(width >= 75rem)'

/** Milliseconds. On desktop the receipts next door start first. Longer, and the card is gone before the result. */
const AFTER_RECEIPTS = 200
const COUNTING = 600

/** The result of a shift close: the money is counted, then the difference shows. */
export function CashPanel() {
  const { ref, scene } = useScene()
  const start = useMediaQuery(SHARES_ROW) ? AFTER_RECEIPTS : 0
  const { expected, counted, difference, warning } = cashModule

  return (
    <div
      ref={ref}
      className={styles.panel}
      data-scene={scene}
      style={{ '--counted': `${start + COUNTING}ms` }}
    >
      <dl className={styles.rows}>
        <div className={styles.row}>
          <Text as="dt" variant="body-l" className={styles.quiet}>
            {expected.label}
          </Text>
          <Text as="dd" variant="label">
            {formatRupiah(expected.amount)}
          </Text>
        </div>
        <div className={styles.row}>
          <Text as="dt" variant="body-l" className={styles.quiet}>
            {counted.label}
          </Text>
          <Text as="dd" variant="label">
            <CountUp value={counted.amount} format={formatRupiah} scene={scene} delay={start} duration={COUNTING} />
          </Text>
        </div>
        <div className={classNames(styles.row, styles.difference)}>
          <Text as="dt" variant="title-m">
            {difference.label}
          </Text>
          <Text as="dd" variant="title-m">
            {formatRupiah(difference.amount)}
          </Text>
        </div>
      </dl>
      <StatusBanner className={styles.warning}>
        {warning}
      </StatusBanner>
    </div>
  )
}
