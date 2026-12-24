import logoBevel from '@/assets/logo/logo-bevel.svg'
import logo from '@/assets/logo/logo.svg'
import { site } from '@/content/site'
import { classNames } from '@/lib/classNames'
import styles from './Brand.module.css'

interface BrandProps {
  className?: string
}

/** Logo and name. The place decides the size, with `--logo-size` and its font. */
export function Brand({ className }: BrandProps) {
  return (
    <span className={classNames(styles.brand, className)}>
      <Logo />
      {site.name}
    </span>
  )
}

interface LogoProps {
  /** Figma draws the logo with a bevel from 48px on, and flat below that. */
  bevel?: boolean
}

/** The mark alone. It has no text alternative, because the name always stands next to it. */
export function Logo({ bevel = false }: LogoProps) {
  return (
    <img
      src={bevel ? logoBevel : logo}
      alt=""
      width={bevel ? 80 : 40}
      height={bevel ? 80 : 40}
      loading={bevel ? 'lazy' : undefined}
      className={styles.logo}
    />
  )
}
