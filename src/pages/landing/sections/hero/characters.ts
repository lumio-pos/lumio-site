import lottie from 'lottie-web/build/player/lottie_light'
import cashier from '@/assets/animations/hero-cashier.json'
import customer from '@/assets/animations/hero-customer.json'

/*
 * The player and both animations. Only useCharacters.ts loads this file, after the page is ready.
 * The first and the last frame of each animation are the artwork, and both take 12 seconds, so they stay together.
 */
const animations = { cashier, customer }

type CharacterName = keyof typeof animations

/**
 * The part of each animation that the still layer shows, as an SVG `viewBox`. The animation gets the box of that
 * layer, because a browser rounds a box to whole pixels, and another box could round the other way.
 */
export type Crops = Partial<Record<CharacterName, string>>

export interface Characters {
  play: () => void
  pause: () => void
  destroy: () => void
}

export async function createCharacters(
  boxes: Record<CharacterName, HTMLElement | null>,
  crops: Crops,
  onRepeat: () => void,
): Promise<Characters> {
  const items = Object.entries(boxes).flatMap(([name, container]) => {
    if (!container) return []
    const animationData: unknown = animations[name as CharacterName]
    const rendererSettings = { preserveAspectRatio: 'none', viewBoxSize: crops[name as CharacterName] }
    return lottie.loadAnimation({ container, animationData, rendererSettings, renderer: 'svg', loop: true, autoplay: false })
  })
  items[0]?.addEventListener('loopComplete', onRepeat)
  await Promise.all(
    items.map((item) => item.isLoaded || new Promise<void>((resolve) => void item.addEventListener('DOMLoaded', () => resolve()))),
  )

  return {
    play: () => items.forEach((item) => item.play()),
    pause: () => items.forEach((item) => item.pause()),
    destroy: () => items.forEach((item) => item.destroy()),
  }
}
