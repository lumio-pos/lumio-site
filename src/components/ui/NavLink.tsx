import { createLink } from '@tanstack/react-router'
import type { ComponentPropsWithRef } from 'react'
import { currentPage } from './currentPage'

function NavAnchor({ children, ...rest }: ComponentPropsWithRef<'a'>) {
  return (
    <a {...rest} aria-current={currentPage(rest)}>
      {children}
    </a>
  )
}

/** A text link in the header, the menu or the footer. Takes every prop of the TanStack Router Link. */
export const NavLink = createLink(NavAnchor)
