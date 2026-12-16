import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { NewsItem } from '@/lib/news'
import { newsPhotos } from '@/lib/newsPhotos'
import { formatDate, formatRelative } from '@/lib/format'
import { cn } from '@/lib/utils'

/** Nunca fica vazia: se uma foto faltar ou falhar, passa para a próxima reserva. */
function NewsPhoto({ news }: { news: NewsItem }) {
  const photos = newsPhotos(news)
  const [failed, setFailed] = useState<string[]>([])
  const current = photos.find((p) => !failed.includes(p.src)) ?? photos[photos.length - 1]
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-peach-100 to-brand-50">
      <img
        key={current.src}
        src={current.src}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed((list) => [...list, current.src])}
        className="h-full w-full object-cover"
      />
      {current.illustrative && <span className="absolute bottom-3 left-3 rounded-full bg-ink-900/70 px-2.5 py-1 text-[11px] font-medium text-white">Imagem ilustrativa</span>}
    </div>
  )
}

/** Cartão de notícia: abre a matéria completa no site da Anvisa. */
export function NewsCard({ news, isNew, lead, photo = true }: { news: NewsItem; isNew?: boolean; lead?: boolean; photo?: boolean }) {
  return (
    <a
      href={news.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-[26px] border border-ink-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card',
        lead && 'lg:grid lg:grid-cols-2',
      )}
    >
      {photo && <NewsPhoto news={news} />}
      <div className={cn('flex flex-1 flex-col p-6', lead && 'lg:justify-center lg:p-10')}>
        <div className="flex items-center gap-2 text-[13px] font-medium text-ink-500">
          {isNew && <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[11px] font-bold text-white">Nova</span>}
          <time dateTime={news.date} title={formatDate(news.date)}>
            {formatRelative(news.date)}
          </time>
        </div>
        <h3 className={cn('mt-3 text-pretty font-bold leading-snug text-ink-900 group-hover:text-brand-700', lead ? 'text-xl lg:text-[1.75rem]' : 'text-[17px]')}>{news.title}</h3>
        {news.summary && <p className={cn('mt-2 line-clamp-3 leading-relaxed text-ink-500', lead ? 'text-[15.5px]' : 'text-[14.5px]')}>{news.summary}</p>}
        <span className={cn('inline-flex items-center gap-1.5 pt-5 text-[14px] font-semibold text-brand-700', !lead && 'mt-auto')}>
          Ler no site da Anvisa <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </a>
  )
}
