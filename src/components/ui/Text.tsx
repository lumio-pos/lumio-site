import type { ComponentPropsWithRef, ElementType } from 'react'
import { classNames } from '@/lib/classNames'
import styles from './Text.module.css'

type TextVariant =
  // Site styles. They grow from the mobile to the desktop size at 75rem.
  | 'display'
  | 'heading'
  | 'subheading'
  | 'figure'
  | 'lead'
  // Design system styles. One size.
  | 'title-l'
  | 'title-m'
  | 'title-s'
  | 'body-l'
  | 'body-m'
  | 'label'
  | 'caption'

type TextOwnProps<T extends ElementType> = {
  /** The element or component to render. Pick it for its meaning, not its size. */
  as?: T
  variant: TextVariant
  className?: string
}

type TextProps<T extends ElementType = 'p'> = TextOwnProps<T> &
  Omit<ComponentPropsWithRef<T>, keyof TextOwnProps<T>>

/** Applies a text style and nothing else. Color is inherited. */
export function Text<T extends ElementType = 'p'>({ as, variant, className, ...rest }: TextProps<T>) {
  const Tag: ElementType = as ?? 'p'
  return <Tag {...rest} className={classNames(styles[variant], className)} />
}
