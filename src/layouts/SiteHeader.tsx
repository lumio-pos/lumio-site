import { Brand } from '@/components/ui/Brand'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { NavLink } from '@/components/ui/NavLink'
import { headerCta, homeLink, productNav, signInNav } from '@/content/navigation'
import { MobileMenu } from '@/layouts/MobileMenu'
import styles from './SiteHeader.module.css'

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Container className={styles.content}>
        <NavLink {...homeLink} className={styles.wordmark}>
          <Brand />
        </NavLink>
        <nav aria-label="Navigasi utama" className={styles.nav}>
          <ul className={styles.list}>
            {productNav.map((item) => (
              <li key={item.label}>
                <NavLink {...item.link} className={styles.link}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          <ButtonLink {...signInNav.link} variant="ghost" size="small" className={styles.signIn}>
            {signInNav.label}
          </ButtonLink>
          <ButtonLink {...headerCta.link} size="small" className={styles.cta}>
            {headerCta.label}
          </ButtonLink>
          <MobileMenu />
        </div>
      </Container>
    </header>
  )
}
