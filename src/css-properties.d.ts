import 'react'

/** `style` carries data to CSS in custom properties, such as `--index`. */
declare module 'react' {
  interface CSSProperties {
    [name: `--${string}`]: string | number | undefined
  }
}
