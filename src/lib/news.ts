export type NewsItem = { title: string; summary: string; url: string; date: string; image: string | null }
export type NewsPage = { items: NewsItem[]; total: number }

export const ANVISA_NEWS_URL = 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa'

/** Assuntos da página Notícias. Os slugs são os mesmos de api/noticias.js. */
export const NEWS_TOPICS = [
  { slug: '', label: 'Todas' },
  { slug: 'alertas', label: 'Alertas e recolhimentos' },
  { slug: 'medicamentos', label: 'Medicamentos' },
  { slug: 'vacinas', label: 'Vacinas' },
  { slug: 'alimentos', label: 'Alimentos e suplementos' },
  { slug: 'cosmeticos', label: 'Cosméticos' },
  { slug: 'exames', label: 'Exames e laboratórios' },
]

export async function fetchNews(params: Record<string, string>, signal?: AbortSignal): Promise<NewsPage> {
  const res = await fetch(`/api/noticias?${new URLSearchParams(params)}`, { signal })
  if (!res.ok) throw new Error(`Falha ao buscar notícias (${res.status})`)
  return res.json()
}

/**
 * Junta a primeira página recém-buscada com o que já está na tela.
 * Mantém as notícias antigas carregadas em "Carregar mais" e descarta as que a Anvisa tirou do ar.
 */
export function mergeLatest(current: NewsItem[], latest: NewsItem[]): { items: NewsItem[]; added: string[] } {
  if (!latest.length) return { items: [], added: [] }
  const known = new Set(current.map((n) => n.url))
  const fetched = new Set(latest.map((n) => n.url))
  const oldest = latest[latest.length - 1].date
  const rest = current.filter((n) => !fetched.has(n.url) && n.date <= oldest)
  return { items: [...latest, ...rest], added: latest.filter((n) => !known.has(n.url)).map((n) => n.url) }
}

/** Acrescenta a página seguinte sem repetir notícias que mudaram de posição. */
export function appendPage(current: NewsItem[], next: NewsItem[]): NewsItem[] {
  const known = new Set(current.map((n) => n.url))
  return [...current, ...next.filter((n) => !known.has(n.url))]
}
