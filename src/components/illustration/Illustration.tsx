import { Fragment, type ComponentPropsWithRef, type CSSProperties, type ReactNode } from 'react'
import { illustrations } from '@/assets/illustrations/manifest'
import { classNames } from '@/lib/classNames'
import styles from './Illustration.module.css'

type Illustrations = typeof illustrations
export type IllustrationName = keyof Illustrations
type LayerName<N extends IllustrationName> = Illustrations[N]['layers'][number]['id']
type SlotName<N extends IllustrationName> = Illustrations[N]['slots'][number]['id']

interface Box {
  x: number
  y: number
  width: number
  height: number
}

interface Manifest {
  width: number
  height: number
  clip: boolean
  layers: readonly (Box & { id: string; src: string })[]
  slots: readonly (Box & { id: string; after: string; radius: string })[]
}

interface IllustrationProps<N extends IllustrationName>
  extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  name: N
  /** Class per layer. Use it to move a layer, never to restyle it. */
  layerClassName?: Partial<Record<LayerName<N>, string>>
  /** Content drawn right above a layer and below the next one. Its box is the whole canvas. */
  after?: Partial<Record<LayerName<N>, ReactNode>>
  /** Content of a frame inside the artwork, for example the tablet screen of the hero. */
  slots?: Partial<Record<SlotName<N>, ReactNode>>
  /** For artwork in the first viewport. */
  priority?: boolean
}

const place = ({ x, y, width, height }: Box): CSSProperties => ({
  '--x': `${x}%`,
  '--y': `${y}%`,
  '--w': `${width}%`,
  '--h': `${height}%`,
})

interface LayerBoxProps<N extends IllustrationName> extends Omit<ComponentPropsWithRef<'div'>, 'children' | 'style'> {
  name: N
  layer: LayerName<N>
}

/** An empty box in the place of one layer, for something that moves along with it. Goes into `after`. */
export function LayerBox<N extends IllustrationName>({ name, layer, className, ...rest }: LayerBoxProps<N>) {
  const art: Manifest = illustrations[name]
  const box = art.layers.find(({ id }) => id === layer)
  return <div {...rest} className={classNames(styles.layer, className)} style={box && place(box)} />
}

/** Figma artwork as a stack of layers on the original canvas. Takes the width of its parent. Always decorative. */
export function Illustration<N extends IllustrationName>({
  name,
  layerClassName,
  after,
  slots,
  priority = false,
  className,
  style,
  ...rest
}: IllustrationProps<N>) {
  const art: Manifest = illustrations[name]
  // The manifest is generated, so its ids and the keys of these props are the same strings.
  const classes = layerClassName as Record<string, string | undefined> | undefined
  const between = after as Record<string, ReactNode> | undefined
  const screens = slots as Record<string, ReactNode> | undefined

  return (
    <div
      {...rest}
      className={classNames(styles.illustration, art.clip && styles.clip, className)}
      style={{ '--canvas': `${art.width} / ${art.height}`, ...style }}
    >
      {art.layers.map((layer) => (
        <Fragment key={layer.id}>
          <img
            src={layer.src}
            alt=""
            aria-hidden
            data-layer={layer.id}
            draggable={false}
            className={classNames(styles.layer, classes?.[layer.id])}
            style={place(layer)}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'auto' : 'async'}
            fetchPriority={priority ? 'high' : undefined}
          />
          {art.slots
            .filter((slot) => slot.after === layer.id && screens?.[slot.id])
            .map((slot) => (
              <div
                key={slot.id}
                data-slot={slot.id}
                className={styles.slot}
                style={{ ...place(slot), '--radius': slot.radius }}
              >
                {screens?.[slot.id]}
              </div>
            ))}
          {between?.[layer.id] ? <div className={styles.between}>{between[layer.id]}</div> : null}
        </Fragment>
      ))}
    </div>
  )
}
