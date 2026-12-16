import { Hero } from '@/components/home/Hero'
import { Differentials, FaqSection, FeaturedSection, LocationSection } from '@/components/home/Sections'
import { HealthNews } from '@/components/home/HealthNews'
import { useDocumentTitle } from '@/lib/useDocumentTitle'

export default function Home() {
  useDocumentTitle('Exames laboratoriais com praticidade e confiança')
  return (
    <>
      {/* Home enxuta: banner, exames em destaque, diferenciais, notícias, dúvidas e localização. */}
      <Hero />
      <FeaturedSection />
      <Differentials />
      <HealthNews />
      <FaqSection />
      <LocationSection />
    </>
  )
}
