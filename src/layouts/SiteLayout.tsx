import type { MouseEvent, ReactNode } from 'react'
import { SiteFooter } from '@/layouts/SiteFooter'
import { SiteHeader } from '@/layouts/SiteHeader'
import { StickyCta } from '@/layouts/StickyCta'
import styles from './SiteLayout.module.css'

const mainId = 'konten'

interface SiteLayoutProps {
  children: ReactNode
  /** The sticky call to action and the button to the top belong to the landing page. */
  isLanding: boolean
}

/** Moves focus without adding `#konten` to the address, which the router would treat as a section. */
function skipToContent(event: MouseEvent<HTMLAnchorElement>) {
  const main = document.getElementById(mainId)
  if (!main) return
  event.preventDefault()
  main.focus()
}

export function SiteLayout({ children, isLanding }: SiteLayoutProps) {
  return (
    <div className={styles.layout}>
      <a href={`#${mainId}`} className={styles.skipLink} onClick={skipToContent}>
        Lewati ke konten
      </a>
      <SiteHeader />
      <main id={mainId} tabIndex={-1} className={styles.main}>
        {children}
        {isLanding && <StickyCta />}
      </main>
      <SiteFooter isLanding={isLanding} />
    </div>
  )
}
