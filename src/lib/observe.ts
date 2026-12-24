export interface ViewOptions {
  /** Grows or shrinks the area that counts as "in view", like a CSS margin. */
  rootMargin?: string
  /** Share of the element that must be visible, 0 to 1. */
  threshold?: number
}

type Listener = (entry: IntersectionObserverEntry) => void

interface Pool {
  observer: IntersectionObserver
  listeners: Map<Element, Set<Listener>>
}

/** One observer per option set, however many elements use it. */
const pools = new Map<string, Pool>()

function getPool({ rootMargin = '0px', threshold = 0 }: ViewOptions): Pool {
  const key = `${rootMargin}|${threshold}`
  const existing = pools.get(key)
  if (existing) return existing

  const listeners: Pool['listeners'] = new Map()
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        for (const listener of [...(listeners.get(entry.target) ?? [])]) listener(entry)
      }
    },
    { rootMargin, threshold },
  )
  const pool = { observer, listeners }
  pools.set(key, pool)
  return pool
}

/** Calls `listener` once with the first measurement, then on every change. Returns the cleanup. */
export function observe(target: Element, options: ViewOptions, listener: Listener): () => void {
  const { observer, listeners } = getPool(options)
  const own = listeners.get(target) ?? new Set<Listener>()
  own.add(listener)
  listeners.set(target, own)
  // An observer reports the first measurement only for a newly observed element.
  observer.unobserve(target)
  observer.observe(target)

  return () => {
    own.delete(listener)
    if (own.size > 0 || listeners.get(target) !== own) return
    listeners.delete(target)
    observer.unobserve(target)
  }
}
