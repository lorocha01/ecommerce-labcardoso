import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { pageSlots } from '@/lib/pagination'
import { cn } from '@/lib/utils'

const SLOT = 'grid h-10 min-w-0 place-items-center rounded-lg text-[14.5px] font-semibold tabular-nums transition'

function Numbers({ page, pages, max, href, className }: { page: number; pages: number; max: number; href: (page: number) => string; className: string }) {
  return (
    <ul className={className}>
      {pageSlots(page, pages, max).map((slot, i) => (
        <li key={slot ?? `gap-${i}`} className="w-10 min-w-0 shrink">
          {slot === null ? (
            <span aria-hidden className={cn(SLOT, 'text-ink-400')}>
              …
            </span>
          ) : slot === page ? (
            <span aria-current="page" className={cn(SLOT, 'bg-brand-600 text-white')}>
              {slot}
            </span>
          ) : (
            <Link to={href(slot)} aria-label={`Página ${slot}`} className={cn(SLOT, 'text-ink-700 hover:bg-brand-50 hover:text-brand-700')}>
              {slot}
            </Link>
          )}
        </li>
      ))}
    </ul>
  )
}

/** Páginas numeradas. No celular mostra menos números, para caber em uma linha. */
export function Pagination({ page, pages, href, className }: { page: number; pages: number; href: (page: number) => string; className?: string }) {
  if (pages < 2) return null
  const arrow = cn(SLOT, 'hidden w-10 text-ink-700 hover:bg-brand-50 hover:text-brand-700 md:grid')
  return (
    <nav aria-label="Páginas" className={cn('flex items-center justify-center gap-1', className)}>
      {page > 1 && (
        <Link to={href(page - 1)} aria-label="Página anterior" className={arrow}>
          <ChevronLeft className="h-5 w-5" />
        </Link>
      )}
      <Numbers page={page} pages={pages} max={7} href={href} className="flex w-full justify-center gap-1 md:hidden" />
      <Numbers page={page} pages={pages} max={13} href={href} className="hidden gap-1 md:flex" />
      {page < pages && (
        <Link to={href(page + 1)} aria-label="Próxima página" className={arrow}>
          <ChevronRight className="h-5 w-5" />
        </Link>
      )}
    </nav>
  )
}
