import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/lib/classNames'
import { Icon } from './Icon'
import styles from './StatusBanner.module.css'

/** A message that stays while a condition lasts. Figma has more tones; the site uses Warning. */
export function StatusBanner({ className, children, ...rest }: ComponentPropsWithRef<'div'>) {
  return (
    <div {...rest} className={classNames(styles.banner, className)}>
      <Icon name="Warning" className={styles.icon} />
      <div className={styles.message}>{children}</div>
    </div>
  )
}
