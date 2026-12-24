import { Illustration } from '@/components/illustration'
import { Reveal, useScene } from '@/components/motion'
import { Container } from '@/components/ui/Container'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { Text } from '@/components/ui/Text'
import { proof, proofClaims, type ProofClaim } from '@/content/proof'
import styles from './Proof.module.css'

const headingId = 'proof-heading'

/** The magnifier moves when most of the receipt is on screen. */
const MOSTLY_VISIBLE = { threshold: 0.6 }

export function Proof() {
  const { ref, scene } = useScene(MOSTLY_VISIBLE)

  return (
    <section aria-labelledby={headingId} className={styles.section}>
      <Container>
        <div className={styles.header}>
          <div className={styles.intro}>
            <SectionIntro
              headingId={headingId}
              heading={proof.heading}
              lead={proof.lead}
              headingClassName={styles.heading}
              leadClassName={styles.lead}
            />
          </div>
          <Illustration
            ref={ref}
            data-scene={scene}
            name="proof-check"
            className={styles.art}
            layerClassName={{ 'magnifier-arm': styles.arm }}
          />
        </div>
        <ul className={styles.ledger}>
          {proofClaims.map((item) => (
            <Row key={item.figure} {...item} />
          ))}
        </ul>
      </Container>
    </section>
  )
}

/** Only the content is revealed. The lines stay, because the artwork stands on the first one. */
function Row({ figure, claim, check }: ProofClaim) {
  return (
    <li className={styles.row}>
      <Reveal className={styles.cells}>
        <Text as="h3" variant="figure">
          {figure}
        </Text>
        <Text variant="lead">{claim}</Text>
        <div className={styles.check}>
          <Text variant="label" className={styles.checkLabel}>
            {proof.checkLabel}
          </Text>
          <Text variant="body-l">{check}</Text>
        </div>
      </Reveal>
    </li>
  )
}
