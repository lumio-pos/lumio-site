import { Illustration, LayerBox, Screenshot } from '@/components/illustration'
import { classNames } from '@/lib/classNames'
import styles from './HeroScene.module.css'
import { SaleScreen } from './SaleScreen'
import { useStory } from './useStory'

/*
 * Both scenes are in the page and CSS shows one. Their images stay lazy, because a browser does not
 * download a lazy image inside `display: none`. With `priority`, every visitor would get both.
 */

/** The whole shop, behind the text. From 54rem. */
export function WideScene() {
  const { scene, cashier, customer, nextCustomer, onScreen, preparing, playing } = useStory('6 4 189 280')

  return (
    <div
      ref={scene}
      className={styles.wide}
      data-on-screen={onScreen || undefined}
      data-animated={playing || undefined}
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
          'tapping-arm': styles.arm,
          'customer-front-shadow': classNames(styles.customer, styles.visitor),
          'customer-back-shadow': classNames(styles.customer, styles.nextVisitor),
          'customer-back': styles.customer,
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
            <>
              <LayerBox ref={customer} name="hero-desktop" layer="customer-front" className={classNames(styles.character, styles.visitor)} />
              <LayerBox ref={nextCustomer} name="hero-desktop" layer="customer-back" className={classNames(styles.character, styles.nextVisitor)} />
            </>
          ),
        }}
        slots={{
          screen: (
            <>
              <Screenshot name="kasir-sell" sizes="282px" />
              {preparing && <SaleScreen />}
            </>
          ),
        }}
      />
    </div>
  )
}

/** The cashier behind the counter, below the text. Below 54rem. */
export function CompactScene() {
  // The same cashier at 64%.
  const { scene, cashier, customer, nextCustomer, onScreen, preparing, playing } = useStory('6.12 3.8 188.62 285.3')

  return (
    <div
      ref={scene}
      className={styles.compact}
      data-on-screen={onScreen || undefined}
      data-animated={playing || undefined}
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
        slots={{
          screen: (
            <>
              <Screenshot name="kasir-sell" sizes="(width >= 546px) 244px, 45vw" />
              {preparing && <SaleScreen />}
            </>
          ),
        }}
      />
      {/* Not in this artwork. They come in from the side, in front of the counter, so they are outside the canvas. */}
      <div ref={customer} className={classNames(styles.character, styles.visitor)} />
      <div ref={nextCustomer} className={classNames(styles.character, styles.nextVisitor)} />
    </div>
  )
}
