import { useEffect, useState } from 'react'
import { useScene } from '@/components/motion'
import { PinDots } from '@/components/ui/PinDots'
import { StaffTile } from '@/components/ui/StaffTile'
import { Text } from '@/components/ui/Text'
import { staffModule } from '@/content/modules'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './StaffSignIn.module.css'

/** Milliseconds between two digits. */
const TYPING = 120

/** A picture of the sign-in screen. Nothing in it can be pressed, so it is one image for assistive technology. */
export function StaffSignIn() {
  const { ref, scene } = useScene({ threshold: 0.6 })
  const reduced = useReducedMotion()
  const [typed, setTyped] = useState(0)
  const { staff, pin, pictureAlt } = staffModule

  useEffect(() => {
    if (scene !== 'shown' || typed === pin.filled) return
    const timer = setTimeout(() => setTyped(typed + 1), TYPING)
    return () => clearTimeout(timer)
  }, [scene, typed, pin.filled])

  return (
    <div ref={ref} className={styles.root} role="img" aria-label={pictureAlt}>
      <div className={styles.tiles} aria-hidden>
        {staff.map(({ wideOnly, ...person }) => (
          <StaffTile key={person.initials} {...person} className={wideOnly ? styles.wideOnly : undefined} />
        ))}
      </div>
      <div className={styles.pin} aria-hidden>
        <Text variant="body-m" className={styles.owner}>
          {pin.owner}
        </Text>
        <PinDots
          length={pin.length}
          filled={scene === 'idle' || reduced ? pin.filled : typed}
          className={styles.dots}
        />
      </div>
    </div>
  )
}
