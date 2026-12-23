import type { ComponentPropsWithRef } from 'react'

type LinkState = Pick<ComponentPropsWithRef<'a'>, 'href' | 'aria-current'>

/**
 * The router marks every link to the current address as the current page. That is wrong for a link to a
 * section: the address keeps the section after the visitor has scrolled on.
 */
export const currentPage = ({ href, 'aria-current': current }: LinkState) => (href?.includes('#') ? undefined : current)
