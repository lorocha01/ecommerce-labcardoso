import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
import { NewsCard } from '@/components/news/NewsCard'
import { Button } from '@/components/ui/Button'
import { Pagination } from '@/components/ui/Pagination'
import { ANVISA_NEWS_URL, NEWS_TOPICS } from '@/lib/news'
import { useDocumentTitle } from '@/lib/useDocumentTitle'
import { useLiveNews } from '@/lib/useLiveNews'
import { cn } from '@/lib/utils'

export default function News() {
  useDocumentTitle('Notícias de saúde')
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const topic = NEWS_TOPICS.some((t) => t.slug === params.get('assunto')) ? params.get('assunto')! : ''
  const [text, setText] = useState(q)
  const page = Math.max(Number.parseInt(params.get('pagina') ?? '', 10) || 1, 1)
  const { items, pages, checkedAt, fresh, failed, refresh } = useLiveNews(topic, q, page)
  const loading = !checkedAt && !failed

  const setFilter = (key: 'q' | 'assunto', value: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        next.delete('pagina')
        return next
      },
      { replace: true },
    )

  const pageHref = (n: number) => {
    const next = new URLSearchParams(params)
    if (n > 1) next.set('pagina', String(n))
    else next.delete('pagina')
    return `?${next}`
  }

  // Ao trocar de página, volta ao começo da lista.
  const listRef = useRef<HTMLDivElement>(null)
  const shownPage = useRef(page)
  useEffect(() => {
    if (shownPage.current === page) return
    shownPage.current = page
    listRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior })
  }, [page])

  // Link para uma página que não existe (mais): vai para a última.
  useEffect(() => {
    if (!checkedAt || !pages || page <= pages) return
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('pagina', String(pages))
        return next
      },
      { replace: true },
    )
  }, [checkedAt, page, pages, setParams])

  // Acompanha mudanças vindas da URL (voltar do navegador, links).
  useEffect(() => setText(q), [q])

  // Busca enquanto digita, a partir de 3 letras.
  useEffect(() => {
    const value = text.trim().length >= 3 ? text.trim() : ''
    if (value === q.trim()) return
    const timer = setTimeout(() => setFilter('q', value), 450)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  const clearFilters = () => {
    setText('')
    setParams({}, { replace: true })
  }

  return (
    <>
      <PageHeader title="Notícias de saúde" description="Tudo o que a Anvisa publica, atualizado automaticamente." crumbs={[{ label: 'Notícias' }]}>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <label className="flex h-12 w-full max-w-xl items-center gap-3 rounded-2xl bg-white px-4 shadow-soft ring-1 ring-ink-100 focus-within:ring-2 focus-within:ring-brand-500/60">
            <Search className="h-4 w-4 shrink-0 text-ink-400" />
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={80} placeholder="Buscar medicamento, marca ou assunto" className="h-full min-w-0 flex-1 bg-transparent text-[15px] focus:outline-none" aria-label="Buscar notícias" />
            {text && (
              <button type="button" onClick={() => setText('')} aria-label="Limpar busca" className="-mr-2 grid h-9 w-9 shrink-0 place-items-center rounded-lg text-ink-500 hover:bg-ink-50">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          <p className="flex items-center gap-2 text-[13.5px] text-ink-500">
            <span className="relative flex h-2 w-2">
              {!failed && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />}
              <span className={cn('relative h-2 w-2 rounded-full', failed ? 'bg-amber-500' : 'bg-emerald-500')} />
            </span>
            {failed
              ? 'Sem conexão com a Anvisa. Tentando de novo a cada minuto.'
              : checkedAt
                ? `Atualizado às ${checkedAt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`
                : 'Buscando notícias…'}
          </p>
        </div>
      </PageHeader>

      <div ref={listRef} className="container scroll-mt-16 py-10 lg:scroll-mt-28 lg:py-12">
        <div className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filtrar por assunto">
          {NEWS_TOPICS.map((t) => (
            <button
              key={t.slug}
              type="button"
              onClick={() => setFilter('assunto', t.slug)}
              aria-pressed={topic === t.slug}
              className={cn('h-10 shrink-0 rounded-full px-4 text-[14px] font-semibold transition', topic === t.slug ? 'bg-brand-600 text-white shadow-brand' : 'bg-white text-ink-700 ring-1 ring-inset ring-ink-100 hover:bg-ink-50')}
            >
              {t.label}
            </button>
          ))}
        </div>

        <p className="sr-only" role="status">
          {fresh.length > 0 && `${fresh.length} ${fresh.length === 1 ? 'notícia nova' : 'notícias novas'}`}
        </p>

        {loading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-96 animate-pulse rounded-[26px] bg-ink-100/70" />
            ))}
          </div>
        )}

        {!loading && !items.length && (
          <div className="card flex flex-col items-center p-10 text-center">
            <p className="text-lg font-bold text-ink-900">{failed ? 'Não foi possível carregar as notícias' : 'Nenhuma notícia encontrada'}</p>
            <p className="mt-2 max-w-md text-[15px] text-ink-500">{failed ? 'O site da Anvisa não respondeu. Tente de novo em instantes.' : 'Tente outra palavra ou veja todos os assuntos.'}</p>
            <Button className="mt-6" onClick={failed ? refresh : clearFilters}>
              {failed ? 'Tentar de novo' : 'Ver todas as notícias'}
            </Button>
          </div>
        )}

        {items.length > 0 && (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((n, i) => (
              <li key={n.url} className={cn(i === 0 && 'sm:col-span-2 lg:col-span-3')}>
                <NewsCard news={n} isNew={fresh.includes(n.url)} lead={i === 0} />
              </li>
            ))}
          </ul>
        )}

        <Pagination page={page} pages={pages} href={pageHref} className="mt-10" />

        <p className="mt-12 text-center text-[13px] text-ink-500">
          Textos e fotos:{' '}
          <a href={ANVISA_NEWS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink-700 underline underline-offset-2 hover:text-brand-700">
            Anvisa
          </a>
          , sob licença{' '}
          <a href="https://creativecommons.org/licenses/by-nd/3.0/deed.pt_BR" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand-700">
            CC BY-ND 3.0
          </a>
          . O laboratório não tem vínculo com a Anvisa.
        </p>
      </div>
    </>
  )
}
