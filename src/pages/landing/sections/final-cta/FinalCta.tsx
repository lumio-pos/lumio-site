import printerDesktop from '@/assets/illustrations/cta-receipt-desktop/printer.svg'
import rays from '@/assets/illustrations/cta-receipt-desktop/rays.svg'
import printerMobile from '@/assets/illustrations/cta-receipt-mobile/printer.svg'
import { useScene } from '@/components/motion'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { Text } from '@/components/ui/Text'
import { finalCta } from '@/content/finalCta'
import { sectionIds, trialCta } from '@/content/navigation'
import styles from './FinalCta.module.css'
import { Receipt } from './Receipt'

const headingId = 'final-cta-heading'

/**
 * The scene is built from the layers of the illustration instead of `Illustration`, because the
 * receipt holds real text and has to grow with it. Everything else is placed from the printer.
 */
export function FinalCta() {
  const { ref, scene } = useScene()

  return (
    <section
      id={sectionIds.pricing}
      aria-labelledby={headingId}
      data-sticky-cta="hide"
      className={styles.section}
    >
      <Container className={styles.layout}>
        <div className={styles.message}>
          <Text as="h2" id={headingId} variant="display" className={styles.heading}>
            {finalCta.heading}
          </Text>
          <div className={styles.offer}>
            <Text variant="lead">{finalCta.lead}</Text>
            <ButtonLink {...trialCta.link} variant="on-brand" size="large" className={styles.button}>
              {trialCta.label}
            </ButtonLink>
            <Text variant="body-m" className={styles.note}>
              <span className={styles.onlyMobile}>{finalCta.note.mobile}</span>
              <span className={styles.onlyWide}>{finalCta.note.desktop}</span>
            </Text>
          </div>
        </div>

        <div className={styles.scene}>
          <div ref={ref} data-scene={scene} className={styles.slot}>
            <div className={styles.paper}>
              <Receipt />
            </div>
          </div>
          <div className={styles.backdrop} aria-hidden="true">
            <img src={rays} alt="" className={styles.rays} loading="lazy" />
          </div>
          <div className={styles.printer} aria-hidden="true">
            <picture>
              <source media="(width >= 48rem)" srcSet={printerDesktop} width={500} height={260} />
              <img src={printerMobile} alt="" width={386} height={130} className={styles.body} loading="lazy" />
            </picture>
            <div className={styles.owner} />
            <div className={styles.coffee} />
          </div>
        </div>
      </Container>
      <div className={styles.counter} />
    </section>
  )
}
