import { useEffect, useRef, useState, type RefObject } from 'react'
import { observe } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { Characters, Crops } from './characters'

/**
 * Brings the cashier and the customer of one scene to life, for as long as half of the cashier is on screen.
 * Until then, without motion, and when the download fails, the still artwork is there, so nothing depends on this.
 */
export function useCharacters(paused: boolean, crops: Crops) {
  const scene = useRef<HTMLDivElement>(null)
  const cashier = useRef<HTMLDivElement>(null)
  const customer = useRef<HTMLDivElement>(null)
  const [characters, setCharacters] = useState<Characters>()
  const reduced = useReducedMotion()
  const [onScreen, setOnScreen] = useState(false)
  const [seen, setSeen] = useState(false)
  const wanted = seen && !reduced
  const playing = onScreen && !paused

  useEffect(() => {
    if (!cashier.current) return
    // Never reports the scene that CSS hides.
    return observe(cashier.current, { threshold: 0.5 }, ({ isIntersecting }) => {
      setOnScreen(isIntersecting)
      if (isIntersecting) setSeen(true)
    })
  }, [])

  useEffect(() => {
    if (!wanted) return
    let created: Characters | undefined
    const stop = whenIdle(async (isStopped) => {
      const { createCharacters } = await import('./characters')
      if (isStopped()) return
      created = await createCharacters({ cashier: cashier.current, customer: customer.current }, crops, () => tapAgain(scene))
      if (isStopped()) {
        created.destroy()
        return
      }
      // The story begins with the tap. One that is under way finishes first.
      if (!isTapping(scene)) tapAgain(scene)
      setCharacters(created)
    })
    return () => {
      stop()
      created?.destroy()
      setCharacters(undefined)
    }
  }, [wanted, crops])

  useEffect(() => {
    if (!characters) return
    if (playing) characters.play()
    else characters.pause()
  }, [characters, playing])

  return { scene, cashier, customer, onScreen, seen, ready: characters !== undefined }
}

/** After the page has loaded and the browser has nothing to do, so the animation never delays the page itself. */
function whenIdle(task: (isStopped: () => boolean) => Promise<void>) {
  let stopped = false
  const run = () => {
    if (!stopped) task(() => stopped).catch(() => undefined)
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

function isTapping({ current: scene }: RefObject<HTMLElement | null>) {
  const animations = scene?.querySelector('[data-layer="tapping-arm"]')?.getAnimations() ?? []
  return animations.some((animation) => animation.effect?.getComputedTiming().progress != null)
}

/** The tap on the tablet is CSS, and a CSS animation starts again when its selector matches again. */
function tapAgain({ current: scene }: RefObject<HTMLElement | null>) {
  if (!scene) return
  scene.removeAttribute('data-tap')
  scene.getBoundingClientRect()
  scene.setAttribute('data-tap', 'true')
}
