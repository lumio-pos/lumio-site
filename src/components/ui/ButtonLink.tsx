import { createLink } from '@tanstack/react-router'
import type { ComponentPropsWithRef } from 'react'
import { buttonClassName, type ButtonStyleProps } from './buttonStyle'
import { currentPage } from './currentPage'

type ButtonAnchorProps = ButtonStyleProps & ComponentPropsWithRef<'a'>

function ButtonAnchor({ variant, size, fullWidth, className, children, ...rest }: ButtonAnchorProps) {
  return (
    <a {...rest} aria-current={currentPage(rest)} className={buttonClassName({ variant, size, fullWidth }, className)}>
      {children}
    </a>
  )
}

/** A link that looks like a Button. Takes every prop of the TanStack Router Link: `to`, `hash`, `preload`, ... */
export const ButtonLink = createLink(ButtonAnchor)
