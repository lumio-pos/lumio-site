import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './CountUp.module.css'
import type { SceneState } from './useScene'

/** Fast start, soft landing: the last digits are readable. */
const easeOut = (t: number) => 1 - (1 - t) ** 4

interface CountUpProps {
  /** An integer. The number runs from 0 to here. */
  value: number
  format: (value: number) => string
  /** The scene of the parent, so several parts can start together. */
  scene: SceneState
  /** Milliseconds. */
  delay: number
  /** Milliseconds. */
  duration: number
}

/**
 * The final text is always in the page and sets the width, so screen readers never hear a
 * running number and nothing around it moves. The running number is drawn on top, aligned to the right.
 */
export function CountUp({ value, format, scene, delay, duration }: CountUpProps) {
  const reduced = useReducedMotion()
  const [done, setDone] = useState(false)
  const running = useRef<HTMLSpanElement>(null)
  const active = scene !== 'idle' && !reduced && !done

  useEffect(() => {
    if (!active || scene !== 'shown') return
    let frame = 0
    let start: number | undefined
    const tick = (now: number) => {
      start ??= now + delay
      const progress = Math.min(Math.max((now - start) / duration, 0), 1)
      if (progress === 1) {
        setDone(true)
        return
      }
      if (running.current) running.current.textContent = format(Math.round(value * easeOut(progress)))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, scene, value, format, delay, duration])

  return (
    <span className={styles.root}>
      <span className={active ? styles.reserved : undefined}>{format(value)}</span>
      {active && (
        <span ref={running} className={styles.running} aria-hidden="true">
          {format(0)}
        </span>
      )}
    </span>
  )
}
