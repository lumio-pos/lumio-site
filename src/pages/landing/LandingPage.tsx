import { DayInShop } from './sections/day/DayInShop'
import { FinalCta } from './sections/final-cta/FinalCta'
import { Hero } from './sections/hero/Hero'
import { HowItWorks } from './sections/how/HowItWorks'
import { FeatureModules } from './sections/modules/FeatureModules'
import { Problem } from './sections/problem/Problem'
import { Proof } from './sections/proof/Proof'
import { Screens } from './sections/screens/Screens'
import { Testimonials } from './sections/testimonials/Testimonials'

export function LandingPage() {
  return (
    <>
      <Hero />
      <Problem />
      <Screens>
        <FeatureModules />
      </Screens>
      <DayInShop />
      <HowItWorks />
      <Proof />
      <Testimonials />
      <FinalCta />
    </>
  )
}
