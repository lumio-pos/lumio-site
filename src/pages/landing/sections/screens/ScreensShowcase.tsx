import { useState } from 'react'
import { screens, type ScreenId } from '@/content/screens'
import { ScreenItem } from './ScreenItem'
import styles from './ScreensShowcase.module.css'

/**
 * Below 75rem every device has its own stage. From 75rem they share one, and a caption brings its
 * device to the front: a pointer or keyboard focus shows it for a moment, a click keeps it there.
 */
export function ScreensShowcase() {
  const [pinned, setPinned] = useState<ScreenId | null>(null)
  const [preview, setPreview] = useState<ScreenId | null>(null)
  const front = preview ?? pinned

  return (
    <ul className={styles.showcase}>
      {screens.captions.map((caption) => (
        <ScreenItem
          key={caption.id}
          {...caption}
          pressed={pinned === caption.id}
          active={front === caption.id}
          // The pointer can leave one caption while another one has the keyboard focus. That preview stays.
          onPreview={(on) => setPreview((current) => (on ? caption.id : current === caption.id ? null : current))}
          onToggle={() => setPinned((current) => (current === caption.id ? null : caption.id))}
        />
      ))}
    </ul>
  )
}
