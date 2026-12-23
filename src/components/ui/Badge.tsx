import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/lib/classNames'
import styles from './Badge.module.css'
import { Icon } from './Icon'

/** The status of one item, in one or two words. Figma has more tones; the site uses Success. */
export function Badge({ className, children, ...rest }: ComponentPropsWithRef<'span'>) {
  return (
    <span {...rest} className={classNames(styles.badge, className)}>
      <Icon name="CheckCircle" size={16} />
      {children}
    </span>
  )
}
