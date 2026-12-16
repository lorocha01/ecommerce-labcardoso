import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { NewsCard } from '@/components/news/NewsCard'
import { buttonClass } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { fetchNews, type NewsItem } from '@/lib/news'
import { NEWS_PATH } from '@/lib/routes'

/** Últimas notícias da Anvisa. Se a busca falhar, a seção some em vez de mostrar erro na home. */
export function HealthNews() {
  const [items, setItems] = useState<NewsItem[] | null>(null)

  useEffect(() => {
    const ctrl = new AbortController()
    fetchNews({ resumo: '1' }, ctrl.signal)
      .then((page) => setItems(page.items))
      .catch(() => !ctrl.signal.aborted && setItems([]))
    return () => ctrl.abort()
  }, [])

  if (items && !items.length) return null

  return (
    <section className="pt-20 lg:pt-28" aria-busy={!items}>
      <div className="container">
        <SectionHeading
          eyebrow="Fonte: Anvisa"
          title="Últimas notícias de saúde"
          action={
            <Link to={NEWS_PATH} className={buttonClass('secondary', 'md')}>
              Ver todas as notícias <ArrowRight className="arrow h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-3">
          {items
            ? items.map((n, i) => (
                <Reveal key={n.url} delay={i * 0.06}>
                  <NewsCard news={n} photo={false} />
                </Reveal>
              ))
            : [0, 1, 2].map((i) => <div key={i} className="h-56 animate-pulse rounded-[26px] bg-ink-100/70" />)}
        </div>
      </div>
    </section>
  )
}
