import type { ComponentPropsWithRef, ElementType } from 'react'
import { classNames } from '@/lib/classNames'
import styles from './Container.module.css'

type ContainerOwnProps<T extends ElementType> = {
  as?: T
  className?: string
}

type ContainerProps<T extends ElementType = 'div'> = ContainerOwnProps<T> &
  Omit<ComponentPropsWithRef<T>, keyof ContainerOwnProps<T>>

/** Centers content at the page width and keeps the side gutters. Backgrounds go on the parent. */
export function Container<T extends ElementType = 'div'>({ as, className, ...rest }: ContainerProps<T>) {
  const Tag: ElementType = as ?? 'div'
  return <Tag {...rest} className={classNames(styles.container, className)} />
}
