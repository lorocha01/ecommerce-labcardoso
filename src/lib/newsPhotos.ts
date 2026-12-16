/**
 * Fotos ilustrativas para as notícias que a Anvisa publica sem imagem (cerca de 7 em cada 10).
 * São fotos genéricas do próprio site da Anvisa (CC BY-ND 3.0), sem marcas de produtos,
 * escolhidas pelo assunto do título. Cada item é o endereço da notícia que contém a foto.
 */
const BASE = 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/'
const photo = (path: string) => `${BASE}${path}/@@images/image/teaser`

/** A ordem importa: vale o primeiro assunto encontrado no título. */
const THEMES: { match: RegExp; photos: string[] }[] = [
  {
    // canetas
    match: /caneta|glp-?1|semaglutida|tirzepatida|retatrutida|liraglutida|insulina|emagrec/i,
    photos: [
      '2026/anvisa-aprova-cinco-novas-canetas-de-glp-1',
      '2026/anvisa-apresenta-plano-de-monitoramento-ativo-para-canetas-glp-1',
      '2026/anvisa-aprova-primeira-caneta-de-semaglutida-sintetica-analoga-ao-ozempic-para-diabetes',
    ],
  },
  {
    // vacinas
    match: /vacina|imuniza|gripe|dengue|meningite|covid|influenza/i,
    photos: [
      '2026/anvisa-define-composicao-das-vacinas-contra-a-gripe-para-2027',
      '2026/anvisa-aprova-vacina-contra-21-sorotipos-da-bacteria-causadora-de-pneumonia-e-meningite',
      '2026/anvisa-autoriza-ampliacao-de-uso-de-vacina-contra-meningite',
      '2026/anvisa-autoriza-estudo-clinico-da-fiocruz-com-vacina-de-mrna-para-covid',
    ],
  },
  {
    // odonto
    match: /odont|dentári|dentista|implantes? dent/i,
    photos: [
      '2026/anvisa-disponibiliza-versao-comentada-da-norma-de-boas-praticas-de-funcionamento-dos-servicos-odontologicos',
    ],
  },
  {
    // injetaveis
    match: /toxina|botulínic|injetáve|ampola|soroterapia|peptídeo|botox|preenchedor|anestésic|ácido hialurônico/i,
    photos: [
      '2026/anvisa-determina-apreensao-de-lote-falsificado-de-toxina-botulinica',
      '2026/anvisa-autoriza-novo-medicamento-biologico-para-doencas-respiratorias',
      '2026/anvisa-autoriza-estudo-clinico-da-fiocruz-com-vacina-de-mrna-para-covid',
    ],
  },
  {
    // sangue
    match: /sangue|hemofilia|hemoterap|anemia|leucemia|linfoma|mieloma|células|transplante|tecidos humanos/i,
    photos: [
      '2026/brasil-e-o-primeiro-pais-a-aprovar-medicamento-para-anemia-hemolitica-autoimune-por-anticorpos-quentes',
      '2026/anvisa-aprova-novo-medicamento-para-hemofilia-a',
    ],
  },
  {
    // cosmeticos
    match: /cosmétic|shampoo|xampu|esmalte|pomada|protetor solar|body splash|perfume|capilar|cabelo|loção|sabonete|maquiagem|alisante|tatuagem|\bpele\b|saneante|repelente|desinfetante|limpeza|estética|rejuvenesce/i,
    photos: [
      '2026/anvisa-atualiza-entendimento-sobre-o-uso-do-termo-mancha-em-cosmeticos',
      '2026/regras-para-producao-de-cosmeticos-artesanais-entram-em-vigor-nesta-sexta-4-12',
      '2026/conheca-as-regras-para-producao-artesanal-de-cosmeticos',
      '2026/anvisa-conclui-analise-detalhada-do-sandbox-regulatorio-de-cosmeticos-personalizados',
      '2026/anvisa-atualiza-listas-de-substancias-para-uso-em-cosmeticos',
    ],
  },
  {
    // suplementos
    match: /suplemento|creatina|whey|vitamina|ômega|fitoter|cannabis|melatonina|\bplantas?\b|natura[li]/i,
    photos: [
      '2026/anvisa-alerta-para-prazo-de-adequacao-as-regras-de-regularizacao-de-alimentos',
      '2026/anvisa-proibe-cha-e-medicamentos-que-prometem-efeito-emagrecedor',
      '2026/acompanhe-o-i-seminario-de-medicinas-tradicionais-e-a-nova-agenda-estrategica-regulatoria',
    ],
  },
  {
    // alimentos
    match: /aliment|azeite|óleo|tempero|chocolate|vinagre|edulcorante|bebida|\bcafé|\bchás?(?= |$)|\bsal\b|queijo|mussarela|água mineral|palmito|\bleite\b|fórmulas? infanti|rotulagem|verduras/i,
    photos: [
      '2026/anvisa-realiza-dialogo-setorial-sobre-regulamentacao-da-lei-no-15-404-2026',
      '2026/anvisa-promove-dialogo-setorial-sobre-atualizacao-periodica-do-regulamento-de-oleos-e-gorduras-vegetais',
      '2026/acompanhe-o-i-seminario-de-medicinas-tradicionais-e-a-nova-agenda-estrategica-regulatoria',
    ],
  },
  {
    // laboratorio
    match: /laborat|pesquisa clínica|ensaio|estudo clínico|diagnóstic|\btestes?\b|análise|farmacopeia|biossimilar|insumo|\bIFAs?\b|impureza|radiofármaco|cosmetovig/i,
    photos: [
      '2026/anvisa-seleciona-projetos-de-novos-medicamentos-para-iniciativa-de-aconselhamento-regulatorio',
      '2026/anvisa-atualiza-entendimento-sobre-intercambialidade-de-biossimilares',
      '2026/anvisa-publica-2o-relatorio-de-metricas-de-inspecoes-em-boas-praticas-clinicas-bpcs',
      '2026/anvisa-divulga-relatorio-anual-de-pesquisa-clinica',
      '2026/anvisa-atualiza-a-lista-de-impurezas-qualificadas-em-medicamentos',
    ],
  },
  {
    // equipamentos
    match: /dispositivos? médic|equipamento|tecnovigil|implante|prótese|radioterapia|raios? x|tomogra|cateter|software|máscara|\bLED\b|MDSAP/i,
    photos: [
      '2026/anvisa-abre-chamamento-publico-para-aperfeicoar-regras-de-tecnovigilancia-no-brasil',
      '2026/anvisa-aprova-novo-medicamento-para-cancer-colorretal-metastatico',
      '2026/anvisa-aprova-medicamento-para-hipertensao-pulmonar',
      '2026/anvisa-aprova-novo-medicamento-para-cancer-de-pulmao-avancado-1',
    ],
  },
  {
    // viagem
    match: /aeroporto|\bportos?\b|fronteira|viaja|viagem|aeronave|navio|importa[çdr]|comércio internacional|bagage|remessa/i,
    photos: [
      '2026/anvisa-estabelece-novas-regras-de-seguranca-sanitaria-para-aeroportos-e-empresas-do-setor-aereo',
    ],
  },
  {
    // medicamentos
    match: /medicamento|remédio|antibiótic|comprimido|genéric|farmác|farmacêutic|\bbulas?\b|receitas?\b(?! federal)|antimicrobian|medicação|testosterona|PrEP\b|prescri|tratamento|câncer|dose|lotes?\b|manipula|\bCMED\b|preços/i,
    photos: [
      '2026/autorizado-importado-experimental-ou-falsificado-anvisa-explica-as-diferencas-entre-os-medicamentos',
      '2026/anvisa-abre-chamamento-para-avaliacao-de-insumos-farmaceuticos-ativos-produzidos-no-brasil',
      '2026/SNCR-o-que-muda-para-farmacias-e-drogarias-com-o-novo-sistema-de-controle-de-receitas',
      '2026/entram-em-vigor-os-novos-compendios-da-farmacopeia-brasileira',
      '2026/anvisa-proibe-cha-e-medicamentos-que-prometem-efeito-emagrecedor',
    ],
  },
  {
    // fiscalizacao
    match: /fiscaliza|apreen|proíb|suspen|recolh|interdi|irregular|falsific|operação|polícia|cigarro|tabaco|fumígen|inspeç|vigilância sanitária/i,
    photos: [
      '2026/acao-conjunta-fiscaliza-estabelecimentos-e-conscientiza-populacao-sobre-riscos-do-tabagismo-em-balneario-camboriu-sc',
      '2026/anvisa-e-vigilancias-do-df-e-do-tocantins-interditam-producao-irregular-de-tirzepatida',
      '2026/como-a-vigilancia-sanitaria-acompanha-as-24-horas-do-seu-dia',
    ],
  },
  {
    // documentos
    match: /formulári|petição|petições|peticion|consulta pública|consultas públicas|consulta dirigida|norma|resolução|RDC|guia|lista|relatóri|edital|chamamento|sistema|\bAVA\b|boletim|SNCR|regulament|prazo|contribuiç|webinar|cartilha|manual|painel|registro|publica/i,
    photos: [
      '2026/anvisa-e-dinavisa-assinam-cooperacao-para-ampliar-fiscalizacao-e-seguranca-de-produtos-e-medicamentos',
      '2026/sncr-anvisa-inicia-etapa-de-integracao-com-sistemas-de-prescricao-eletronica-e-amplia-prazo-para-implementacao',
    ],
  },
]

/** Assuntos institucionais e tudo o que não se encaixa acima. */
const GENERAL = [
  '2026/reuniao-da-diretoria-colegiada-da-anvisa-tera-nova-data',
  '2026/20a-reuniao-ordinaria-publica-da-anvisa-periodo-de-transicao-para-emissao-de-receitas-eletronicas-no-sncr-e-prorrogado',
  '2026/a-anvisa-tambem-faz-parte-dessa-historia',
  '2026/anvisa-e-dinavisa-assinam-cooperacao-para-ampliar-fiscalizacao-e-seguranca-de-produtos-e-medicamentos',
  '2026/sncr-anvisa-inicia-etapa-de-integracao-com-sistemas-de-prescricao-eletronica-e-amplia-prazo-para-implementacao',
]

/** Última reserva, guardada no próprio site: aparece mesmo se a Anvisa sair do ar. */
const LOCAL_PHOTO = '/brand/noticias.svg'

const chosen = new Map<string, string>()
const uses = new Map<string, number>()

/**
 * Foto da notícia seguida das reservas, na ordem em que devem ser tentadas.
 * Quando há várias opções no assunto, usa a menos repetida; a escolha não muda enquanto o site está aberto.
 */
export function newsPhotos(news: { url: string; title: string; image: string | null }): { src: string; illustrative: boolean }[] {
  let pick = chosen.get(news.url)
  if (!pick) {
    const options = THEMES.find((t) => t.match.test(news.title))?.photos ?? GENERAL
    pick = options.reduce((best, p) => ((uses.get(p) ?? 0) < (uses.get(best) ?? 0) ? p : best))
    chosen.set(news.url, pick)
    if (!news.image) uses.set(pick, (uses.get(pick) ?? 0) + 1)
  }
  const reserves = [photo(pick), ...GENERAL.filter((p) => p !== pick).slice(0, 1).map(photo), LOCAL_PHOTO]
  return [...(news.image ? [{ src: news.image, illustrative: false }] : []), ...reserves.map((src) => ({ src, illustrative: true }))]
}
