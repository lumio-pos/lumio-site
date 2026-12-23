import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/lib/classNames'
import styles from './PinDots.module.css'

type PinDotsProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
  length: number
  /** How many dots are filled, from the start. */
  filled: number
}

/** The digits of a masked PIN. Decorative: what stands around it describes the picture. */
export function PinDots({ length, filled, className, ...rest }: PinDotsProps) {
  return (
    <div {...rest} aria-hidden className={classNames(styles.dots, className)}>
      {Array.from({ length }, (_, index) => (
        <span key={index} className={classNames(styles.dot, index < filled && styles.filled)} />
      ))}
    </div>
  )
}
