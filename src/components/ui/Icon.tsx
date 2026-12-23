import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/lib/classNames'
import styles from './Icon.module.css'
import { iconPaths, type IconName } from './iconPaths'

export type { IconName }

type IconProps = Omit<ComponentPropsWithRef<'svg'>, 'name' | 'children'> & {
  name: IconName
  size?: 16 | 24
}

/** Takes the text color of its parent. Always decorative: the text next to it says what it means. */
export function Icon({ name, size = 24, className, ...rest }: IconProps) {
  return (
    <svg
      {...rest}
      className={classNames(styles.icon, className)}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden
    >
      <path d={iconPaths[name]} />
    </svg>
  )
}
