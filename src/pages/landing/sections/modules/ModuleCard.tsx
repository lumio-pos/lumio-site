import type { ReactNode } from 'react'
import { Text } from '@/components/ui/Text'
import { classNames } from '@/lib/classNames'
import styles from './ModuleCard.module.css'

interface ModuleCardProps {
  title: string
  body: string
  /** Introduces the picture to screen readers. Leave it out when the picture has its own text alternative. */
  example?: string
  /** The card takes a full row on tablets. */
  wide?: boolean
  className?: string
  /** The picture under the text. */
  children: ReactNode
}

export function ModuleCard({ title, body, example, wide = false, className, children }: ModuleCardProps) {
  return (
    <div className={classNames(styles.card, wide && styles.wide, className)}>
      <div className={styles.text}>
        <Text as="h3" variant="subheading">
          {title}
        </Text>
        <Text variant="body-l" className={styles.body}>
          {body}
        </Text>
      </div>
      <div className={styles.picture}>
        {example && <p className="visually-hidden">{example}</p>}
        {children}
      </div>
    </div>
  )
}
