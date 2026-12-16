import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchNews, findNew, type NewsItem } from './news'

const REFRESH_MS = 60_000

type State = {
  items: NewsItem[]
  pages: number
  /** Última verificação que deu certo. */
  checkedAt: Date | null
  /** Notícias que chegaram com a página já aberta. */
  fresh: string[]
  failed: boolean
}
const EMPTY: State = { items: [], pages: 0, checkedAt: null, fresh: [], failed: false }

/** Uma página de notícias da Anvisa, verificada de novo a cada minuto enquanto a aba está visível. */
export function useLiveNews(topic: string, q: string, page: number) {
  const [state, setState] = useState<State>(EMPTY)
  const refreshRef = useRef<() => Promise<void>>()
  const filter = `${topic}|${q}`
  const lastFilter = useRef(filter)

  useEffect(() => {
    const ctrl = new AbortController()
    let lastTry = 0
    let running = false
    // Ao trocar só de página, mantém a numeração na tela enquanto carrega.
    const sameFilter = lastFilter.current === filter
    lastFilter.current = filter
    setState((s) => ({ ...EMPTY, pages: sameFilter ? s.pages : 0 }))

    const refresh = async () => {
      if (running) return
      running = true
      lastTry = Date.now()
      try {
        const result = await fetchNews({ assunto: topic, q, pagina: String(page) }, ctrl.signal)
        if (ctrl.signal.aborted) return
        setState((s) => ({
          items: result.items,
          pages: result.pages,
          checkedAt: new Date(),
          fresh: page === 1 && s.checkedAt ? [...findNew(s.items, result.items), ...s.fresh] : [],
          failed: false,
        }))
      } catch {
        if (!ctrl.signal.aborted) setState((s) => ({ ...s, failed: true }))
      } finally {
        running = false
      }
    }
    refreshRef.current = refresh

    void refresh()
    const timer = setInterval(() => !document.hidden && void refresh(), REFRESH_MS)
    const onVisible = () => !document.hidden && Date.now() - lastTry >= REFRESH_MS && void refresh()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      ctrl.abort()
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [topic, q, page, filter])

  const refresh = useCallback(() => void refreshRef.current?.(), [])
  return { ...state, refresh }
}
