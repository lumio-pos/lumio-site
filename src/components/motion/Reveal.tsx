import type { HTMLAttributes } from 'react'
import { classNames } from '@/lib/classNames'
import styles from './Reveal.module.css'
import { useScene } from './useScene'

/** One block rises a short way and fades in when it is scrolled into view. Do not use it on the hero. */
export function Reveal({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const { ref, scene } = useScene()
  return <div {...rest} ref={ref} className={classNames(styles.reveal, className)} data-scene={scene} />
}

/** The items of a list fade in one after another, with one observer for the list. */
export function RevealGroup({ className, ...rest }: HTMLAttributes<HTMLUListElement>) {
  const { ref, scene } = useScene<HTMLUListElement>()
  return <ul {...rest} ref={ref} className={classNames(styles.group, className)} data-scene={scene} />
}
