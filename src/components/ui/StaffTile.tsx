import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/lib/classNames'
import styles from './StaffTile.module.css'

type StaffTileOwnProps = {
  initials: string
  name: string
  /** The job of the person, such as "Kasir". Not the ARIA role. */
  role: string
}

type StaffTileProps = StaffTileOwnProps & Omit<ComponentPropsWithRef<'div'>, keyof StaffTileOwnProps | 'children'>

/** A staff member on the till unlock screen. A picture of the tile: it cannot be pressed. */
export function StaffTile({ initials, name, role, className, ...rest }: StaffTileProps) {
  return (
    <div {...rest} className={classNames(styles.tile, className)}>
      <span className={styles.avatar} aria-hidden>
        {initials}
      </span>
      <span className={styles.name}>{name}</span>
      <span className={styles.role}>{role}</span>
    </div>
  )
}
