import { Link } from 'react-router-dom'
import type { Product } from '@/types'
import { formatCurrency } from '@/lib/format'
import { cn } from '@/lib/utils'
import { BuyButton } from './BuyButton'
import { ProductArt } from './ProductArt'

/** Card da página de exames e dos exames relacionados. */
export function ShopCard({ product }: { product: Product }) {
  const url = `/exames/${product.slug}`
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-brand-600 transition-shadow hover:shadow-lift">
      <Link to={url} className="group relative block overflow-hidden" tabIndex={-1} aria-hidden>
        <ProductArt icon={product.icon} tone={product.tone} imageUrl={product.imageUrl} alt="" className="aspect-square w-full transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute bottom-3 left-3 rounded bg-brand-600/85 px-4 py-1.5 text-xs font-medium text-white">saiba mais</span>
        {!product.active && <DraftBadge className="absolute left-3 top-3" />}
      </Link>
      <div className="flex flex-1 flex-col p-3.5 text-center sm:p-5">
        <h3 className="mb-3 min-h-[3rem] hyphens-auto break-words text-sm font-bold text-white sm:text-base">
          <Link to={url} className="transition-opacity hover:opacity-80">
            {product.name}
          </Link>
        </h3>
        <p className="tabular text-xl font-bold text-white">{formatCurrency(product.price)}</p>
        <p className="mt-1 min-h-5 text-[13px] text-white/80 sm:text-sm">
          {product.installments && `Em até ${product.installments.count}x de ${formatCurrency(product.installments.value)}`}
        </p>
        <div className="mt-auto pt-4">
          <BuyButton product={product} className="rounded-full bg-white px-6 py-2 text-sm font-semibold text-brand-700 shadow-sm transition hover:bg-peach-50 active:scale-95">
            Comprar
          </BuyButton>
        </div>
      </div>
    </article>
  )
}

export function DraftBadge({ className }: { className?: string }) {
  return <span className={cn('rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-ink-900', className)}>Rascunho</span>
}
