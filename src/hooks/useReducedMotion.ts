import { useMediaQuery } from './useMediaQuery'

/** The prerendered HTML counts as "reduced": that renders the final state, which is always safe. */
export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)', true)
