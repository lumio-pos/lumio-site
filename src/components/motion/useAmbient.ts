import { useCallback, useState, type RefCallback } from 'react'
import { observe } from '@/hooks/useInView'

/** Shrinks the observed area to the middle line of the screen. */
const MIDDLE_LINE = { rootMargin: '-50% 0px -50% 0px' }

type SetOn = (on: boolean) => void

/** Sections on the middle line. Two of them where one ends and the next begins: the last to arrive wins. */
const onLine: SetOn[] = []

const update = () => onLine.forEach((setOn, index) => setOn(index === onLine.length - 1))

function leave(setOn: SetOn) {
  const index = onLine.indexOf(setOn)
  if (index === -1) return
  onLine.splice(index, 1)
  setOn(false)
  update()
}

/**
 * For the one quiet movement a section may have. Put `ref` and `data-ambient={ambient}` on the
 * section, and let it run only under `[data-ambient='on']`. Only the section in the middle of the
 * screen gets `on`, so two never run together, and all of them pause off screen. Let it end within
 * five seconds: longer movement needs a stop button.
 */
export function useAmbient<T extends Element = HTMLElement>(): { ref: RefCallback<T>; ambient: 'on' | 'off' } {
  const [on, setOn] = useState(false)

  const ref = useCallback((node: T | null) => {
    if (!node) return
    const stop = observe(node, MIDDLE_LINE, ({ isIntersecting }) => {
      if (!isIntersecting) leave(setOn)
      else if (!onLine.includes(setOn)) {
        onLine.push(setOn)
        update()
      }
    })
    return () => {
      stop()
      leave(setOn)
    }
  }, [])

  return { ref, ambient: on ? 'on' : 'off' }
}
