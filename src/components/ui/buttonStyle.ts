import { classNames } from '@/lib/classNames'
import styles from './Button.module.css'

export type ButtonStyleProps = {
  variant?: 'primary' | 'secondary' | 'ghost' | 'on-brand'
  /** `small` (40px) is for pointer-first places such as the header, `large` is 56px. */
  size: 'small' | 'large'
  fullWidth?: boolean
}

/** The one style source of Button and ButtonLink. */
export function buttonClassName({ variant = 'primary', size, fullWidth = false }: ButtonStyleProps, className?: string) {
  return classNames(styles.button, styles[size], styles[variant], fullWidth && styles.fullWidth, className)
}
