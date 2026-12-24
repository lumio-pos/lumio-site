import { Icon } from '@/components/ui/Icon'
import { hero } from '@/content/hero'
import styles from './AnimationToggle.module.css'

interface AnimationToggleProps {
  paused: boolean
  onToggle: () => void
}

/** Not in Figma. The scene moves for as long as it is on screen, and WCAG 2.2.2 asks for a way to stop that. */
export function AnimationToggle({ paused, onToggle }: AnimationToggleProps) {
  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label={paused ? hero.animation.play : hero.animation.pause}
      onClick={onToggle}
    >
      <Icon name={paused ? 'Play' : 'Pause'} size={16} />
    </button>
  )
}
