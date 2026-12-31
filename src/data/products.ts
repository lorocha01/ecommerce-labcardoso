import type { ArtTone, Product } from '@/types'
import catalog from './products.json'

/**
 * CATÁLOGO DE EXAMES
 * ------------------------------------------------------------------
 * Os exames ficam em `products.json`. Todos entram como RASCUNHO: não aparecem
 * na loja, na busca nem no carrinho, e só o painel logado consegue vê-los.
 *
 * Para publicar um exame para todos os visitantes, inclua o slug em `PUBLISHED`
 * e veja "Publicando exames" no README, para que quem já visitou o site também
 * receba a mudança. Ativar pelo painel só vale no navegador usado.
 */
const PUBLISHED = new Set<string>([])

const BASE_DATE = '2026-12-31T12:00:00.000Z'

const visuals: Record<string, { icon: string; tone: ArtTone }> = {
  'cat-checkups': { icon: 'clipboard', tone: 'wine' },
  'cat-combos': { icon: 'flask', tone: 'red' },
  'cat-exames': { icon: 'droplet', tone: 'rose' },
  'cat-testes': { icon: 'testtube', tone: 'peach' },
}

export const products: Product[] = catalog.map((p) => ({
  ...p,
  ...visuals[p.categoryId],
  id: p.slug,
  imageUrl: `/images/exames/${p.slug}.webp`,
  tags: [],
  active: PUBLISHED.has(p.slug),
  featured: false,
  dataStatus: 'demonstrativo',
  createdAt: BASE_DATE,
  updatedAt: BASE_DATE,
}))
