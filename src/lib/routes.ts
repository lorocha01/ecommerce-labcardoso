/** Página única de compras ("Comprar exames"), opcionalmente filtrada por categoria. */
export const SHOP_PATH = '/exames'

export const shopUrl = (categorySlug?: string, q?: string) => {
  const params = new URLSearchParams()
  if (categorySlug) params.set('categoria', categorySlug)
  if (q) params.set('q', q)
  const qs = params.toString()
  return qs ? `${SHOP_PATH}?${qs}` : SHOP_PATH
}

/** Área de resultados de exames. */
export const RESULTS_PATH = '/resultados'

/** Portal de notícias da Anvisa. */
export const NEWS_PATH = '/noticias'

