import { useState } from 'react'
import { DeviceLaptop, DevicePhone, DeviceTablet } from '@/components/illustration'
import { useScene } from '@/components/motion'
import { Icon } from '@/components/ui/Icon'
import { Text } from '@/components/ui/Text'
import { screens, type ScreenId } from '@/content/screens'
import { classNames } from '@/lib/classNames'
import styles from './ScreenItem.module.css'

const devices = { tablet: DeviceTablet, web: DeviceLaptop, phone: DevicePhone } satisfies Record<ScreenId, unknown>

/** Width of each screen per layout: one stage, two columns, one column. */
const sizes: Record<ScreenId, string> = {
  tablet: '(width >= 75rem) 526px, (width >= 40rem) 50vw, 79vw',
  web: '(width >= 75rem) 808px, (width >= 40rem) 46vw, 75vw',
  phone: '(width >= 75rem) 210px, (width >= 40rem) 25vw, 51vw',
}

/** The devices are tall: at the first pixel they would rise below the screen. */
const HALF_VISIBLE = { threshold: 0.5 }

type ScreenItemProps = (typeof screens.captions)[number] & {
  /** Kept in front by a click. */
  pressed: boolean
  /** In front now, by a click, the pointer or keyboard focus. */
  active: boolean
  onPreview: (on: boolean) => void
  onToggle: () => void
}

export function ScreenItem({ id, icon, title, text, screenAlt, pressed, active, onPreview, onToggle }: ScreenItemProps) {
  const { ref, scene } = useScene(HALF_VISIBLE)
  const Device = devices[id]

  // Mounted on first use and kept, so it can fade out too. Most visitors never need it.
  const [hasFront, setHasFront] = useState(false)
  if (id === 'web' && active && !hasFront) setHasFront(true)

  return (
    <li className={styles.item} data-screen={id}>
      <div ref={ref} className={styles.stage} data-scene={scene} data-active={active || undefined}>
        <Device sizes={sizes[id]} alt={screenAlt} className={styles.device} />
      </div>
      {/* The laptop stands behind the other two. This copy fades in above them, so nothing jumps between layers. */}
      {hasFront && (
        <div className={classNames(styles.stage, styles.front)} data-active={active || undefined}>
          <Device sizes={sizes[id]} className={styles.device} />
        </div>
      )}
      <div className={styles.caption} data-active={active || undefined}>
        <Icon name={icon} className={styles.icon} />
        <div className={styles.text}>
          <Text as="h3" variant="title-m" className={styles.title}>
            {title}
          </Text>
          <Text variant="body-l" className={styles.description}>
            {text}
          </Text>
        </div>
        {/* Covers the caption. Exists only where the devices overlap: elsewhere it would do nothing. */}
        <button
          type="button"
          className={styles.control}
          aria-label={`${title}: ${screens.bringToFront}`}
          aria-pressed={pressed}
          onClick={onToggle}
          onPointerEnter={(event) => event.pointerType === 'mouse' && onPreview(true)}
          onPointerLeave={() => onPreview(false)}
          onFocus={(event) => event.currentTarget.matches(':focus-visible') && onPreview(true)}
          onBlur={() => onPreview(false)}
        />
      </div>
    </li>
  )
}
