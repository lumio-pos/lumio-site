import { Illustration, type IllustrationName } from '@/components/illustration'
import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { Text } from '@/components/ui/Text'
import type { NavItem } from '@/content/navigation'
import styles from './StatusPage.module.css'

type StatusAction = NavItem | { label: string; onClick: () => void }

/** Spot art keeps its 160px above the title. Scenes get their own column on wide screens. */
type StatusIllustration = Extract<
  IllustrationName,
  'welcome' | 'back-office-login' | 'no-search-results' | 'something-went-wrong' | 'empty-transaction-history'
>

const artClass: Record<StatusIllustration, string | undefined> = {
  welcome: styles.scene,
  'back-office-login': styles.hero,
  'no-search-results': styles.spot,
  'something-went-wrong': styles.spot,
  'empty-transaction-history': styles.spot,
}

interface StatusPageProps {
  title: string
  body: string
  illustration: StatusIllustration
  /** The first action is the primary one. */
  actions: readonly StatusAction[]
}

/** A page that says what happened and what to do next. Built from design system parts only. */
export function StatusPage({ title, body, illustration, actions }: StatusPageProps) {
  return (
    <Container className={styles.page}>
      <Illustration name={illustration} priority className={artClass[illustration]} />
      <div className={styles.text}>
        <Text as="h1" variant="heading" className={styles.title} tabIndex={-1}>
          {title}
        </Text>
        <Text variant="lead" className={styles.body}>
          {body}
        </Text>
        <div className={styles.actions}>
          {actions.map((action, index) => {
            const variant = index === 0 ? 'primary' : 'secondary'
            return 'link' in action ? (
              <ButtonLink key={action.label} {...action.link} variant={variant} size="large">
                {action.label}
              </ButtonLink>
            ) : (
              <Button key={action.label} onClick={action.onClick} variant={variant} size="large">
                {action.label}
              </Button>
            )
          })}
        </div>
      </div>
    </Container>
  )
}
