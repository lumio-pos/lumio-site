import { useCallback, useState, type RefCallback } from 'react'
import { observe, type ViewOptions } from '@/hooks/useInView'

/**
 * `idle`: first render, no JavaScript, or already on screen when the page opened. Shows the final state.
 * `waiting`: below the screen. The start state may apply.
 * `shown`: scrolled into view. Plays once.
 */
export type SceneState = 'idle' | 'waiting' | 'shown'

/** A scene starts when the element is clearly on screen, not at the first pixel. */
const SCENE_MARGIN = '0px 0px -8% 0px'

/**
 * Drives one entrance. Put `scene` on the element as `data-scene` and style it in the module:
 *
 *   :global(html[data-motion='on']) .receipts[data-scene='waiting'] { ... }
 *   :global(html[data-motion='on']) .receipts[data-scene='shown'] { animation: ... backwards; }
 *
 * Only an element that is below the screen ever gets `waiting`, so nothing that a visitor
 * can already see is hidden again.
 */
export function useScene<T extends Element = HTMLDivElement>({
  rootMargin = SCENE_MARGIN,
  threshold,
}: ViewOptions = {}): { ref: RefCallback<T>; scene: SceneState } {
  const [scene, setScene] = useState<SceneState>('idle')

  const ref = useCallback(
    (node: T | null) => {
      if (!node) return
      let measured = false
      const stop = observe(node, { rootMargin, threshold }, (entry) => {
        if (!measured) {
          measured = true
          if (entry.boundingClientRect.top < window.innerHeight) stop()
          else setScene('waiting')
          return
        }
        if (!entry.isIntersecting) return
        setScene('shown')
        stop()
      })
      return stop
    },
    [rootMargin, threshold],
  )

  return { ref, scene }
}
