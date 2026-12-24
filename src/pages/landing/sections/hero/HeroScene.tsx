import { Illustration, LayerBox, Screenshot } from '@/components/illustration'
import { classNames } from '@/lib/classNames'
import styles from './HeroScene.module.css'
import type { Crops } from './characters'
import { useCharacters } from './useCharacters'

interface SceneProps {
  /** The visitor has stopped the animation. */
  paused: boolean
}

/*
 * Both scenes are in the page and CSS shows one. Their images stay lazy, because a browser does not
 * download a lazy image inside `display: none`. With `priority`, every visitor would get both.
 */

const wideCrops: Crops = { cashier: '6 4 189 280', customer: '8 8 179 430' }
/** The same cashier at 64%. */
const compactCrops: Crops = { cashier: '6.12 3.8 188.62 285.3' }

/** The whole shop, behind the text. From 54rem. */
export function WideScene({ paused }: SceneProps) {
  const { scene, cashier, customer, onScreen, ready } = useCharacters(paused, wideCrops)

  return (
    <div
      ref={scene}
      className={styles.wide}
      data-tap
      data-on-screen={onScreen || undefined}
      data-animated={ready || undefined}
      aria-hidden
    >
      <div className={styles.wideCounter} />
      <Illustration
        name="hero-desktop"
        className={styles.wideArt}
        layerClassName={{
          wall: styles.wall,
          backdrop: styles.wideBackdrop,
          shelves: styles.shelves,
          'lamp-1': classNames(styles.lamp, styles.hung, styles.hungFirst),
          'lamp-2': classNames(styles.lamp, styles.hung, styles.hungSecond, styles.second),
          'lamp-3': classNames(styles.lamp, styles.hung, styles.third),
          counter: styles.counter,
          'counter-top': styles.plant,
          tablet: styles.tapped,
          'tapping-arm': styles.arm,
          'customer-front-shadow': styles.customer,
          'customer-back-shadow': styles.customer,
          'customer-back': classNames(styles.customer, styles.breathing),
          'customer-front': styles.customer,
        }}
        after={{
          backdrop: (
            <>
              <LayerBox name="hero-desktop" layer="lamp-1" className={classNames(styles.light, styles.hung, styles.hungFirst)} />
              <LayerBox name="hero-desktop" layer="lamp-2" className={classNames(styles.light, styles.hung, styles.hungSecond, styles.second)} />
              <LayerBox name="hero-desktop" layer="lamp-3" className={classNames(styles.light, styles.hung, styles.third)} />
            </>
          ),
          cashier: <LayerBox ref={cashier} name="hero-desktop" layer="cashier" className={styles.character} />,
          'customer-front': (
            <LayerBox ref={customer} name="hero-desktop" layer="customer-front" className={classNames(styles.character, styles.customer)} />
          ),
        }}
        slots={{ screen: <Screenshot name="kasir-sell" sizes="282px" /> }}
      />
    </div>
  )
}

/** The cashier behind the counter, below the text. Below 54rem. */
export function CompactScene({ paused }: SceneProps) {
  // On most phones the arm is below the screen when the page opens, so the tap waits for the cashier.
  const { scene, cashier, onScreen, seen, ready } = useCharacters(paused, compactCrops)

  return (
    <div
      ref={scene}
      className={styles.compact}
      data-tap={seen || undefined}
      data-on-screen={onScreen || undefined}
      data-animated={ready || undefined}
      aria-hidden
    >
      <div className={styles.compactCounter} />
      <Illustration
        name="hero-mobile"
        className={styles.compactArt}
        layerClassName={{
          backdrop: styles.compactBackdrop,
          counter: styles.counter,
          'lamp-1': styles.lamp,
          'lamp-2': classNames(styles.lamp, styles.second),
          tablet: styles.tapped,
          'tapping-arm': styles.arm,
        }}
        after={{
          backdrop: (
            <>
              <LayerBox name="hero-mobile" layer="lamp-1" className={styles.light} />
              <LayerBox name="hero-mobile" layer="lamp-2" className={classNames(styles.light, styles.second)} />
            </>
          ),
          cashier: <LayerBox ref={cashier} name="hero-mobile" layer="cashier" className={styles.character} />,
        }}
        slots={{ screen: <Screenshot name="kasir-sell" sizes="(width >= 546px) 244px, 45vw" /> }}
      />
    </div>
  )
}
