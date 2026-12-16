export type NewsItem = { title: string; summary: string; url: string; date: string; image: string | null }
export type NewsPage = { items: NewsItem[]; pages: number }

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

/** Notícias publicadas depois da mais recente que já estava na tela. */
export function findNew(current: NewsItem[], latest: NewsItem[]): string[] {
  const known = new Set(current.map((n) => n.url))
  const newest = current.reduce((max, n) => (n.date > max ? n.date : max), '')
  return latest.filter((n) => !known.has(n.url) && n.date >= newest).map((n) => n.url)
}
