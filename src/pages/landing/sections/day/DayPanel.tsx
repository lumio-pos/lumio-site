import { illustrations } from '@/assets/illustrations/manifest'
import { Illustration } from '@/components/illustration'
import { useScene } from '@/components/motion'
import { Text } from '@/components/ui/Text'
import { day, type DayMoment } from '@/content/day'
import { classNames } from '@/lib/classNames'
import styles from './DayPanel.module.css'

const layerClassName = { cloud: styles.cloud, shutter: styles.shutter, lights: styles.lights }

/** The scene starts when half of the artwork is visible, so also when a card is swiped in. */
const HALF_VISIBLE = { threshold: 0.5 }

const morningShutter = illustrations['day-morning'].layers.find((layer) => layer.id === 'shutter')

/**
 * The morning shutter is drawn half rolled up. While it opens, this copy stays in place and the
 * layer itself slides out from under it, which makes one long shutter. Hidden at rest.
 */
const rolledShutter = (
  <img
    src={morningShutter?.src}
    alt=""
    aria-hidden
    draggable={false}
    loading="lazy"
    decoding="async"
    className={styles.rolledShutter}
  />
)

export function DayPanel({ moment }: { moment: DayMoment }) {
  const { ref, scene } = useScene(HALF_VISIBLE)

  return (
    <li className={classNames(styles.panel, styles[moment.id])}>
      <div className={styles.text}>
        <Text as="time" variant="subheading" dateTime={moment.dateTime}>
          <span className="visually-hidden">{day.timePrefix} </span>
          {moment.time}
        </Text>
        <Text as="h3" variant="title-l">
          {moment.title}
        </Text>
        <Text variant="body-l" className={styles.body}>
          {moment.text}
        </Text>
      </div>
      <div ref={ref} data-scene={scene} className={styles.artwork}>
        <Illustration
          name={moment.illustration}
          layerClassName={layerClassName}
          after={moment.id === 'morning' ? { shop: rolledShutter } : undefined}
          className={styles.illustration}
        />
      </div>
    </li>
  )
}
