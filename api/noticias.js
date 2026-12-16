/**
 * GET /api/noticias — notícias publicadas no site da Anvisa.
 *
 *   ?resumo=1        3 notícias para a página inicial, sem avisos internos da agência
 *   ?assunto=<slug>  filtra por assunto (ver TOPICS)
 *   ?q=<texto>       busca em todo o acervo
 *   ?pagina=<n>      página da lista, a partir de 1
 *
 * Roda como função na Vercel porque a Anvisa não libera CORS para outros domínios.
 * Entrega só título, resumo, data, foto e link: a leitura completa acontece no site da Anvisa.
 */
const ANVISA = 'https://www.gov.br/anvisa/'
const SOURCE = `${ANVISA}++api++/pt-br/assuntos/noticias-anvisa/@search`
/** 1 em destaque + 12: fecha as linhas da grade de 2 e de 3 colunas. */
const PAGE_SIZE = 13

/** Assuntos da página Notícias: termos procurados no título. Os slugs são os mesmos de src/lib/news.ts. */
const TOPICS = {
  alertas: 'recolhimento* OR apreens* OR proíb* OR suspen* OR falsific* OR irregular* OR alerta*',
  medicamentos: 'medicamento* OR remédio* OR caneta* OR semaglutida OR antibiótico* OR cannabis',
  vacinas: 'vacina* OR imuniza*',
  alimentos: 'alimento* OR alimentar* OR suplemento* OR creatina* OR tempero*',
  cosmeticos: 'cosmético* OR shampoo* OR esmalte* OR pomada* OR protetor*',
  exames: 'exame* OR laboratório* OR laboratorial* OR diagnóstico* OR autoteste* OR teste*',
}

/** Avisos internos da agência e do setor regulado, que não interessam ao paciente. */
const INSTITUTIONAL =
  /diretoria colegiada|setor regulado|consulta (pública|dirigida)|audiência pública|abre consulta|tomada pública|semin[áa]rio|webinar|workshop|evento(?!s? advers)|reunião|reúne|sandbox|formulário|peticion|edital|concurso|agenda regulatória|servidor|\bICH\b|\bIFAs?\b|solicitação de registro|terminologia/i

const STOPWORDS = new Set(['para', 'com', 'que', 'dos', 'das', 'uma', 'por', 'and', 'not'])

/** A busca da Anvisa falha com símbolos e palavras muito curtas; cada palavra vira um prefixo. */
const searchTerms = (q) =>
  (q.slice(0, 80).toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w))
    .slice(0, 6)
    .map((w) => `${w}*`)
    .join(' ')

const json = (body, status, cache) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache },
  })

const toNews = (n) => {
  const photo = n.image_scales?.image?.[0]?.scales?.teaser?.download
  return { title: n.title, summary: n.description ?? '', url: n['@id'], date: n.effective, image: photo ? `${n['@id']}/${photo}` : null }
}

export async function GET(request) {
  const input = new URL(request.url).searchParams
  const summary = input.get('resumo') === '1'
  const page = Math.min(Math.max(Number.parseInt(input.get('pagina') ?? '', 10) || 1, 1), 5000)

  const query = new URLSearchParams({
    portal_type: 'News Item',
    sort_on: 'effective',
    sort_order: 'descending',
    b_size: String(summary ? 30 : PAGE_SIZE),
    b_start: String(summary ? 0 : (page - 1) * PAGE_SIZE),
  })
  query.append('metadata_fields', 'effective')
  query.append('metadata_fields', 'image_scales')
  if (!summary) {
    const topic = input.get('assunto') ?? ''
    if (Object.hasOwn(TOPICS, topic)) query.set('Title', TOPICS[topic])
    const terms = searchTerms(input.get('q') ?? '')
    if (terms) query.set('SearchableText', terms)
  }

  try {
    const res = await fetch(`${SOURCE}?${query}`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`Anvisa respondeu ${res.status}`)
    const data = await res.json()
    if (!Array.isArray(data.items)) throw new Error('Resposta inesperada da Anvisa')
    const all = data.items.filter((n) => n?.title && n?.effective && String(n['@id']).startsWith(ANVISA))

    if (summary) {
      const health = all.filter((n) => !INSTITUTIONAL.test(n.title))
      const items = (health.length >= 3 ? health : all).slice(0, 3).map(toNews)
      return json({ items, pages: 1 }, 200, 'public, max-age=0, s-maxage=600, stale-while-revalidate=3600')
    }
    // Cache de 1 min: a página consulta a cada minuto e a Anvisa recebe no máximo uma consulta por minuto por filtro.
    return json({ items: all.map(toNews), pages: Math.ceil((data.items_total ?? all.length) / PAGE_SIZE) }, 200, 'public, max-age=0, s-maxage=60')
  } catch (error) {
    console.error('[noticias]', error)
    return json({ items: [], pages: 0 }, 502, 'no-store')
  }
}
