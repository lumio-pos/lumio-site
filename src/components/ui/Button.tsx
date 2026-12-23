import type { ComponentPropsWithRef } from 'react'
import { buttonClassName, type ButtonStyleProps } from './buttonStyle'

type ButtonProps = ButtonStyleProps & ComponentPropsWithRef<'button'>

export function Button({ variant, size, fullWidth, type = 'button', className, ...rest }: ButtonProps) {
  return <button {...rest} type={type} className={buttonClassName({ variant, size, fullWidth }, className)} />
}
