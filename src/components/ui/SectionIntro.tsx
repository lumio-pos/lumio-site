import { Reveal, RiseLines } from '@/components/motion'
import { Text } from '@/components/ui/Text'

interface SectionIntroProps {
  /** For the `aria-labelledby` of the section. */
  headingId: string
  heading: string
  lead: string
  headingClassName?: string
  leadClassName?: string
}

/** The heading of a section and the text that belongs to it. No wrapper, because each section places them its own way. */
export function SectionIntro({ headingId, heading, lead, headingClassName, leadClassName }: SectionIntroProps) {
  return (
    <>
      <Text as="h2" id={headingId} variant="heading" className={headingClassName}>
        <RiseLines>{heading}</RiseLines>
      </Text>
      <Reveal>
        <Text variant="lead" className={leadClassName}>
          {lead}
        </Text>
      </Reveal>
    </>
  )
}
