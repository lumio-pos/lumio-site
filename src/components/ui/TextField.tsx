import styles from './TextField.module.css'

/** A picture of a filled TextField, size Small. Plain text: no focus, and not announced as an input. */
export function TextField({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.root}>
      <span>{label}</span>
      <span className={styles.field}>{value}</span>
    </div>
  )
}
