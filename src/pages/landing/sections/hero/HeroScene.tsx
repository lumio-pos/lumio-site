import { Illustration, Screenshot } from '@/components/illustration'
import { useInView } from '@/hooks/useInView'
import { classNames } from '@/lib/classNames'
import styles from './HeroScene.module.css'

/*
 * Both scenes are in the page and CSS shows one. Their images stay lazy, because a browser does not
 * download a lazy image inside `display: none`. With `priority`, every visitor would get both.
 */

/** The whole shop, behind the text. From 54rem. */
export function WideScene() {
  return (
    <div className={styles.wide} data-tap aria-hidden>
      <div className={styles.wideCounter} />
      <Illustration
        name="hero-desktop"
        className={styles.wideArt}
        layerClassName={{
          wall: styles.wall,
          backdrop: styles.wideBackdrop,
          'lamp-1': classNames(styles.lamp, styles.hung, styles.hungFirst),
          'lamp-2': classNames(styles.lamp, styles.hung, styles.hungSecond, styles.second),
          'lamp-3': classNames(styles.lamp, styles.hung, styles.third),
          counter: styles.counter,
          'counter-top': styles.plant,
          tablet: styles.tapped,
          'tapping-arm': styles.arm,
          'customer-front-shadow': styles.customer,
          'customer-back-shadow': styles.customer,
          'customer-back': classNames(styles.customer, styles.breathing, styles.later),
          'customer-front': classNames(styles.customer, styles.breathing),
        }}
        slots={{ screen: <Screenshot name="kasir-sell" sizes="282px" /> }}
      />
    </div>
  )
}

const ARM_VISIBLE = { threshold: 0.8 }

/** The cashier behind the counter, between the text and the facts. Below 54rem. */
export function CompactScene() {
  // On most phones the arm is below the screen when the page opens, so the tap waits for it.
  const { ref, inView } = useInView(ARM_VISIBLE)

  return (
    <div ref={ref} className={styles.compact} data-tap={inView || undefined} aria-hidden>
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
        slots={{ screen: <Screenshot name="kasir-sell" sizes="(width >= 546px) 244px, 45vw" /> }}
      />
    </div>
  )
}
