import { Hero } from '../components/Hero'
import { LogoStrip } from '../components/LogoStrip'
import { TemplateCoverage } from '../components/TemplateCoverage'
import { ArchitectureDiagram } from '../components/ArchitectureDiagram'
import { FeaturesGrid } from '../components/FeaturesGrid'
import { HowItWorks } from '../components/HowItWorks'
import { AccuracyMetrics } from '../components/AccuracyMetrics'
import { SecuritySection } from '../components/SecuritySection'
import { ComparisonTable } from '../components/ComparisonTable'
import { UseCases } from '../components/UseCases'
import { Testimonial } from '../components/Testimonial'
import { Pricing } from '../components/Pricing'
import { FAQ } from '../components/FAQ'
import { FinalCTA } from '../components/FinalCTA'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function HomePage() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <LogoStrip />
      <TemplateCoverage />
      <ArchitectureDiagram />
      <FeaturesGrid />
      <HowItWorks />
      <AccuracyMetrics />
      <SecuritySection />
      <ComparisonTable />
      <UseCases />
      <Testimonial />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  )
}
