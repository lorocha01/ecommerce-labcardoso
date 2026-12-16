import { useCallback, useEffect, useRef, useState } from 'react'
import { appendPage, fetchNews, mergeLatest, type NewsItem } from './news'

const REFRESH_MS = 60_000

type State = {
  items: NewsItem[]
  total: number
  /** Última verificação que deu certo. */
  checkedAt: Date | null
  /** Notícias que chegaram com a página já aberta. */
  fresh: string[]
  failed: boolean
}
const EMPTY: State = { items: [], total: 0, checkedAt: null, fresh: [], failed: false }

/** Notícias da Anvisa com verificação automática a cada minuto enquanto a aba está visível. */
export function useLiveNews(topic: string, q: string) {
  const [state, setState] = useState<State>(EMPTY)
  const [loadingMore, setLoadingMore] = useState(false)
  const [moreFailed, setMoreFailed] = useState(false)
  const session = useRef<{ ctrl: AbortController; refresh: () => Promise<void> } | null>(null)

  useEffect(() => {
    const ctrl = new AbortController()
    let lastTry = 0
    let running = false
    setState(EMPTY)
    setLoadingMore(false)
    setMoreFailed(false)

    const refresh = async () => {
      if (running) return
      running = true
      lastTry = Date.now()
      try {
        const page = await fetchNews({ assunto: topic, q }, ctrl.signal)
        if (ctrl.signal.aborted) return
        setState((s) => {
          const { items, added } = mergeLatest(s.items, page.items)
          const fresh = s.checkedAt ? [...added, ...s.fresh] : []
          return { items, total: page.total, checkedAt: new Date(), fresh, failed: false }
        })
      } catch {
        if (!ctrl.signal.aborted) setState((s) => ({ ...s, failed: true }))
      } finally {
        running = false
      }
    }
    session.current = { ctrl, refresh }

    void refresh()
    const timer = setInterval(() => !document.hidden && void refresh(), REFRESH_MS)
    const onVisible = () => !document.hidden && Date.now() - lastTry >= REFRESH_MS && void refresh()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      ctrl.abort()
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [topic, q])

  const loadMore = useCallback(
    async (count: number) => {
      const signal = session.current?.ctrl.signal
      setLoadingMore(true)
      setMoreFailed(false)
      try {
        const page = await fetchNews({ assunto: topic, q, inicio: String(count) }, signal)
        if (!signal?.aborted) setState((s) => ({ ...s, items: appendPage(s.items, page.items), total: page.total }))
      } catch {
        if (!signal?.aborted) setMoreFailed(true)
      } finally {
        if (!signal?.aborted) setLoadingMore(false)
      }
    },
    [topic, q],
  )

  const refresh = useCallback(() => void session.current?.refresh(), [])
  return { ...state, loadingMore, moreFailed, loadMore, refresh }
}
