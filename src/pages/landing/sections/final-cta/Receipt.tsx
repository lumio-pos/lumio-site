import { Text } from '@/components/ui/Text'
import { receipt, type ReceiptLine } from '@/content/finalCta'
import { classNames } from '@/lib/classNames'
import styles from './Receipt.module.css'

export function Receipt() {
  return (
    <div className={styles.receipt}>
      <h3 className="visually-hidden">{receipt.heading}</h3>
      <div className={styles.header}>
        <Text variant="subheading" className={styles.large}>
          {receipt.title}
        </Text>
        <Text variant="body-m" className={styles.subtitle}>
          {receipt.subtitle}
        </Text>
      </div>

      <div className={styles.block}>
        <Lines lines={receipt.included} />
      </div>

      <div className={styles.block}>
        <Text variant="body-l">{receipt.afterTrial.title}</Text>
        <Lines lines={receipt.afterTrial.prices} />
      </div>

      <dl className={styles.block}>
        <div className={classNames(styles.line, styles.total)}>
          <Text as="dt" variant="title-l">
            {receipt.total.label}
          </Text>
          <Text as="dd" variant="subheading" className={classNames(styles.value, styles.large)}>
            {receipt.total.value}
          </Text>
        </div>
      </dl>
    </div>
  )
}

function Lines({ lines }: { lines: readonly ReceiptLine[] }) {
  return (
    <dl className={styles.lines}>
      {lines.map(({ label, value }) => (
        <div key={label} className={styles.line}>
          <Text as="dt" variant="body-l">
            {label}
          </Text>
          <Text as="dd" variant="label" className={styles.value}>
            {value}
          </Text>
        </div>
      ))}
    </dl>
  )
}
