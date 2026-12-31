import { Hero } from '@/components/home/Hero'
import { Differentials, FaqSection, FeaturedSection, LocationSection } from '@/components/home/Sections'
import { ResultsForm } from '@/components/results/ResultsForm'
import { ServiceInfo, UnimedHighlight } from '@/components/home/ServiceInfo'
import { HealthNews } from '@/components/home/HealthNews'
import { useDocumentTitle } from '@/lib/useDocumentTitle'

export default function Home() {
  useDocumentTitle('Exames laboratoriais com praticidade e confiança')
  return (
    <>
      {/* Home enxuta: banner, resultados, atendimento, Unimed, exames em destaque, diferenciais, notícias, dúvidas e localização. */}
      <Hero />
      <ResultsForm />
      <ServiceInfo />
      <UnimedHighlight />
      <FeaturedSection />
      <Differentials />
      <HealthNews />
      <FaqSection />
      <LocationSection />
    </>
  )
}
