import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import type { ProductFaq } from '@/types'
import { useStore } from '@/store'
import { useShopProducts } from '@/store/hooks'
import { BuyButton } from '@/components/product/BuyButton'
import { ProductArt } from '@/components/product/ProductArt'
import { DraftBadge, ShopCard } from '@/components/product/ShopCard'
import { formatCurrency } from '@/lib/format'
import { useDocumentTitle } from '@/lib/useDocumentTitle'
import { cn, whatsappLink } from '@/lib/utils'
import NotFound from './NotFound'

const TITLE = 'text-center text-2xl font-extrabold text-ink-900 md:text-4xl'
const CTA = 'min-w-[220px] rounded-full px-10 py-4 text-center text-base font-bold transition active:scale-[0.98]'

export default function ProductDetail() {
  const { id } = useParams()
  const products = useShopProducts()
  const addViewed = useStore((s) => s.addViewed)
  const whatsapp = useStore((s) => s.settings.whatsapp)
  const product = products.find((p) => p.slug === id || p.id === id)
  useDocumentTitle(product?.name ?? 'Exame')

  useEffect(() => {
    if (product?.active) addViewed(product.id)
  }, [product?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!product) return <NotFound />
  const related = (product.relatedIds ?? []).map((r) => products.find((p) => p.id === r)).filter((p): p is NonNullable<typeof p> => !!p && p.id !== product.id)

  return (
    <>
      <section className="bg-ink-50 py-10 md:py-16">
        <div className="container grid items-center gap-8 lg:grid-cols-2">
          <div>
            {!product.active && <DraftBadge className="mb-4 inline-block" />}
            <h1 className="text-3xl font-extrabold leading-tight text-ink-900 md:text-5xl">{product.name}</h1>
            {product.shortDescription && <p className="mt-4 max-w-md text-base text-ink-800 md:text-lg">{product.shortDescription}</p>}
            <p className="tabular mt-6 text-3xl font-bold text-ink-900 md:text-4xl">{formatCurrency(product.price)}</p>
            {product.installments && (
              <p className="mt-1 text-ink-600">
                Em até {product.installments.count}x de {formatCurrency(product.installments.value)}
              </p>
            )}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <BuyButton product={product} className={cn(CTA, 'bg-brand-600 text-white hover:bg-brand-700')}>
                Comprar agora
              </BuyButton>
              <a
                href={whatsappLink(whatsapp, `Olá! Vim pelo site e gostaria de mais informações sobre o exame: ${product.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(CTA, 'border-2 border-ink-900 py-3.5 text-ink-900 hover:bg-ink-900 hover:text-white')}
              >
                Fale Conosco
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <ProductArt icon={product.icon} tone={product.tone} imageUrl={product.imageUrl} alt={product.name} size="lg" className="aspect-square w-full max-w-[350px]" />
          </div>
        </div>
      </section>

      {!!product.infoCards?.length && (
        <section className="container grid grid-cols-2 gap-4 py-10 md:grid-cols-4" aria-label="Informações do exame">
          {product.infoCards.map((c, i) => (
            <div key={i} className="rounded-xl border border-ink-100 bg-white p-5 text-center shadow-soft">
              <span className="mb-3 block text-3xl" aria-hidden>
                {c.icon}
              </span>
              <h2 className="text-sm font-bold text-ink-900">{c.title}</h2>
              <p className="mt-1 text-[13px] text-ink-700">{c.desc}</p>
            </div>
          ))}
        </section>
      )}

      {product.description && (
        <section className="container py-10 md:py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className={TITLE}>{product.detailTitle || `O que é o exame ${product.name}?`}</h2>
            <p className="mt-4 whitespace-pre-line leading-relaxed text-ink-800 md:text-center">{product.description}</p>
          </div>
        </section>
      )}

      {!!product.faqItems?.length && <Questions key={product.id} items={product.faqItems} />}

      {related.length > 0 && (
        <section className="container py-10 md:py-16">
          <h2 className={cn(TITLE, 'mb-8')}>Produtos relacionados</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {related.slice(0, 4).map((p) => (
              <ShopCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}

function Questions({ items }: { items: ProductFaq[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="bg-ink-50 py-10 md:py-16">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <h2 className={cn(TITLE, 'mb-8')}>Perguntas frequentes</h2>
          <div className="space-y-3">
            {items.map((f, i) => (
              <div key={i} className="overflow-hidden rounded-xl border border-ink-100 bg-white shadow-soft">
                <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold text-ink-900 md:px-6">
                  {f.question}
                  <ChevronDown className={cn('h-5 w-5 shrink-0 text-brand-600 transition-transform duration-300', open === i && 'rotate-180')} />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <p className="mx-5 whitespace-pre-line border-t border-ink-100 pb-5 pt-4 text-[15px] leading-relaxed text-ink-800 md:mx-6">{f.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
