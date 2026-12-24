import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { backToTop } from '@/content/navigation'
import { observe } from '@/lib/observe'
import { prefersReducedMotion } from '@/lib/prefersReducedMotion'
import styles from './BackToTop.module.css'

/** The height of the button and the space below it. From there on it lies on the footer and covers nothing else. */
const footerInView = { rootMargin: '0px 0px -128px 0px' }

function scrollToTop(event: MouseEvent) {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  // The button is about to go away. A mouse or a finger needs no ring on the logo, a keyboard does.
  document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true, focusVisible: event.detail === 0 })
}

/** Goes into the footer, and shows once enough of the footer is on screen. */
export function BackToTop() {
  const ref = useRef<HTMLButtonElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const footer = ref.current?.closest('footer')
    if (footer) return observe(footer, footerInView, ({ isIntersecting }) => setIsVisible(isIntersecting))
  }, [])

  return (
    <Button
      ref={ref}
      variant="on-brand"
      size="small"
      aria-label={backToTop.accessibleName}
      data-visible={isVisible}
      className={styles.button}
      onClick={scrollToTop}
    >
      <Icon name="ArrowUp" />
      {backToTop.label}
    </Button>
  )
}
