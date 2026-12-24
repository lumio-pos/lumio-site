import { useEffect, useRef, useState } from 'react'
import { observe } from '@/lib/observe'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { Story } from './story'

/**
 * Plays the story of a sale in one scene, for as long as any of it is on screen. The next time it starts again.
 * Until then, without motion, and when a download fails, the still artwork is there, so nothing depends on this.
 * `cashierBox` is the part of the cashier that the still layer shows, as an SVG `viewBox`: the one of the layer's
 * file, minus the place of the animation on the canvas, which is 1040, 420 in the wide artwork.
 */
export function useStory(cashierBox: string) {
  const scene = useRef<HTMLDivElement>(null)
  const cashier = useRef<HTMLDivElement>(null)
  const customer = useRef<HTMLDivElement>(null)
  const nextCustomer = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [onScreen, setOnScreen] = useState(false)
  /** The page is ready, so the pictures and the player can load. */
  const [ready, setReady] = useState(false)
  const [story, setStory] = useState<Story>()
  const preparing = ready && !reduced

  useEffect(() => {
    if (!scene.current) return
    // Never reports the scene that CSS hides. Without the margin, a scene that only touches the screen counts as well.
    return observe(scene.current, { rootMargin: '-1px' }, ({ isIntersecting }) => setOnScreen(isIntersecting))
  }, [])

  useEffect(() => {
    if (onScreen && !ready) return whenIdle(() => setReady(true))
  }, [onScreen, ready])

  useEffect(() => {
    if (!preparing || !scene.current || !cashier.current || !customer.current || !nextCustomer.current) return
    const cast = { scene: scene.current, cashier: cashier.current, customer: customer.current, nextCustomer: nextCustomer.current }
    const controller = new AbortController()
    const { signal } = controller
    const start = async () => {
      const { createStory } = await import('./story')
      signal.throwIfAborted()
      const created = await createStory(cast, cashierBox, signal)
      if (!signal.aborted) setStory(created)
    }
    start().catch(() => undefined)
    return () => {
      controller.abort()
      setStory(undefined)
    }
  }, [preparing, cashierBox])

  useEffect(() => {
    if (!story) return
    if (onScreen) story.play()
    else story.stop()
  }, [story, onScreen])

  return { scene, cashier, customer, nextCustomer, onScreen, preparing, playing: story !== undefined }
}

/** After the page has loaded and the browser has nothing to do, so the story never delays the page itself. */
function whenIdle(task: () => void) {
  let stopped = false
  const run = () => {
    if (!stopped) task()
  }
  // Safari has no requestIdleCallback.
  const wait = () => ('requestIdleCallback' in window ? requestIdleCallback(run, { timeout: 1500 }) : setTimeout(run, 200))
  if (document.readyState === 'complete') wait()
  else window.addEventListener('load', wait, { once: true })
  return () => {
    stopped = true
    window.removeEventListener('load', wait)
  }
}
