import type { ComponentPropsWithRef } from 'react'
import { Illustration } from './Illustration'
import { Screenshot, type ScreenshotName } from './Screenshot'

interface DeviceProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  /** Width of the screen on the page, as in the `sizes` attribute of an image. */
  sizes: string
  /** What the screen shows. Leave it out when the text next to the device says it. */
  alt?: string
}

function device(name: 'device-tablet' | 'device-phone' | 'device-laptop', screenshot: ScreenshotName) {
  return function Device({ sizes, alt, ...rest }: DeviceProps) {
    return <Illustration {...rest} name={name} slots={{ screen: <Screenshot name={screenshot} sizes={sizes} alt={alt} /> }} />
  }
}

/** Tablet with the selling screen of Kasir. */
export const DeviceTablet = device('device-tablet', 'kasir-sell')
/** Phone with the home screen of the owner app. */
export const DevicePhone = device('device-phone', 'owner-home')
/** Laptop with the home screen of the back office. */
export const DeviceLaptop = device('device-laptop', 'back-office-home')
