import { useId } from 'react'
import { Logo } from '@/components/ui/Brand'
import { Container } from '@/components/ui/Container'
import { NavLink } from '@/components/ui/NavLink'
import { Text } from '@/components/ui/Text'
import { footerNav, type NavGroup } from '@/content/navigation'
import { site } from '@/content/site'
import { BackToTop } from '@/layouts/BackToTop'
import styles from './SiteFooter.module.css'

export function SiteFooter({ isLanding }: { isLanding: boolean }) {
  return (
    // The sticky call to action steps aside here, so it never covers the last links.
    <footer className={styles.footer} data-sticky-cta="hide">
      <Container className={styles.content}>
        <div className={styles.brand}>
          <Logo bevel />
          <div className={styles.name}>
            <p className={styles.wordmark}>{site.name}</p>
            <Text variant="body-l">{site.tagline}</Text>
          </div>
        </div>
        <div className={styles.groups}>
          {footerNav.map((group) => (
            <FooterGroup key={group.title} {...group} />
          ))}
        </div>
        <Text variant="body-m" className={styles.copyright}>
          {site.copyright}
        </Text>
      </Container>
      {isLanding && <BackToTop />}
    </footer>
  )
}

function FooterGroup({ title, items }: NavGroup) {
  const titleId = useId()
  return (
    <nav aria-labelledby={titleId}>
      <Text as="h2" id={titleId} variant="label" className={styles.title}>
        {title}
      </Text>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.label}>
            <NavLink {...item.link} className={styles.link}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
