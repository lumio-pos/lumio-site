import { useRouter } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { trialCta } from '@/content/navigation'
import { observe } from '@/hooks/useInView'
import styles from './StickyCta.module.css'

/** On the hero, the final call to action and the footer: each shows this button, or ends the page. */
const hideSelector = '[data-sticky-cta="hide"]'

/** Follows the marked elements. True once none of them is on screen. */
function useIsClear() {
  const router = useRouter()
  const [isClear, setIsClear] = useState(false)

  useEffect(() => {
    let stops: (() => void)[] = []
    const stop = () => stops.forEach((stopOne) => stopOne())

    const watch = () => {
      stop()
      // Without the page, as after a failed load, the footer alone must not bring the bar up.
      const hasPage = document.querySelector(`main ${hideSelector}`) !== null
      const targets = hasPage ? [...document.querySelectorAll(hideSelector)] : []
      // Until each one has been measured, it counts as on screen.
      const onScreen = new Set(targets)
      stops = targets.map((target) =>
        observe(target, {}, ({ isIntersecting }) => {
          if (isIntersecting) onScreen.add(target)
          else onScreen.delete(target)
          setIsClear(onScreen.size === 0)
        }),
      )
    }

    watch()
    // The page can load after this component.
    const unsubscribe = router.subscribe('onRendered', watch)
    return () => {
      unsubscribe()
      stop()
    }
  }, [router])

  return isClear
}

export function StickyCta() {
  const isVisible = useIsClear()

  return (
    <div className={styles.bar} data-visible={isVisible}>
      <ButtonLink {...trialCta.link} size="large" fullWidth className={styles.button}>
        {trialCta.label}
      </ButtonLink>
    </div>
  )
}
