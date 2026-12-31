import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CreditCard, FileCheck2, MapPin, Search, ShoppingCart, X } from 'lucide-react'
import { useStore } from '@/store'
import { useCategoryMap, useShopProducts } from '@/store/hooks'
import { ShopCard } from '@/components/product/ShopCard'
import { buttonClass } from '@/components/ui/Button'
import { PixelSquares } from '@/components/ui/PixelSquares'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { searchProducts } from '@/lib/search'
import { useDocumentTitle } from '@/lib/useDocumentTitle'
import { whatsappLink } from '@/lib/utils'

const STEPS = [
  { icon: ShoppingCart, title: 'Escolha', text: 'seu exame' },
  { icon: CreditCard, title: 'Confirme', text: 'a forma de pagamento' },
  { icon: FileCheck2, title: 'Guarde', text: 'o número do seu pedido' },
  { icon: MapPin, title: 'Compareça', text: 'ao laboratório para a coleta' },
]

/** Página de compras: todos os exames em grade, com busca. Aceita ?q= e ?categoria=<slug>. */
export default function Catalog() {
  const products = useShopProducts()
  const categoryMap = useCategoryMap()
  const whatsapp = useStore((s) => s.settings.whatsapp)
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const category = Object.values(categoryMap).find((c) => c.slug === params.get('categoria'))
  useDocumentTitle(category ? `${category.name} · Comprar exames` : 'Comprar exames')

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const list = category ? products.filter((p) => p.categoryId === category.id) : products
    return searchProducts(list, categoryMap, q).map((r) => r.product)
  }, [products, categoryMap, category, q])

  return (
    <>
      <section className="relative isolate flex h-[240px] items-center overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 md:h-[340px]">
        <div className="absolute inset-0 -z-10 bg-noise opacity-40" />
        <PixelSquares tone="white" className="absolute -right-4 -top-4 -z-10 h-40 w-40 opacity-15 md:h-64 md:w-64" />
        <div className="container flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <h1 className="text-4xl font-extrabold uppercase leading-tight text-white md:text-6xl">
            Compre seus
            <br />
            exames online
          </h1>
          <p className="text-2xl font-extrabold uppercase italic text-peach-200 md:text-5xl">Rápido e fácil</p>
        </div>
      </section>

      <div className="container py-8">
        <ol className="grid grid-cols-2 gap-6 rounded-2xl border border-brand-100 bg-white px-5 py-6 shadow-card md:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3 text-brand-700">
              <Icon className="h-8 w-8 shrink-0" strokeWidth={1.5} />
              <span className="text-sm leading-tight">
                <span className="block text-base font-bold">{title}</span>
                {text}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <section className="container pb-14" aria-label="Exames">
        <div className="mx-auto mb-8 max-w-2xl">
          <div className="relative">
            <input
              type="search"
              value={q}
              onChange={(e) => setParam('q', e.target.value)}
              placeholder="Qual exame você procura?"
              aria-label="Buscar exames"
              className="h-12 w-full rounded-full border border-ink-200 bg-white pl-5 pr-12 text-[15px] text-ink-900 placeholder:text-ink-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <Search className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-600" />
          </div>
          {category && (
            <button type="button" onClick={() => setParam('categoria', '')} className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3.5 py-1.5 text-sm font-semibold text-brand-800 ring-1 ring-inset ring-brand-100">
              {category.name} <X className="h-3.5 w-3.5" aria-label="Remover filtro" />
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {results.map((p) => (
              <ShopCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="py-10 text-center">
            <p className="text-lg font-bold text-ink-900">{products.length ? 'Nenhum exame encontrado.' : 'Nossos exames online estarão disponíveis em breve.'}</p>
            <p className="mt-2 text-ink-600">Fale com a nossa equipe para consultar exames e valores.</p>
            <a href={whatsappLink(whatsapp, 'Olá! Vim pelo site e gostaria de informações sobre exames.')} target="_blank" rel="noopener noreferrer" className={buttonClass('primary', 'lg') + ' mt-6'}>
              <WhatsAppIcon className="h-5 w-5" /> Falar no WhatsApp
            </a>
          </div>
        )}
      </section>
    </>
  )
}
