# Laboratório Cardoso — E-commerce de exames (demonstrativo)

Loja virtual e painel administrativo **100% frontend** para o Laboratório Cardoso (Pedregulho/SP — *Dedicação e confiança desde 1974*).
Não há banco de dados, gateway de pagamento ou integração com sistemas laboratoriais: todos os dados da loja são fictícios e ficam no **LocalStorage** do navegador.

A única fonte externa são as notícias da Anvisa (página `/noticias` e bloco **Últimas notícias de saúde** da página inicial): a função `api/noticias.js` (Vercel) lê as notícias públicas do site da agência. A página `/noticias` verifica novidades a cada minuto enquanto está aberta. No `npm run dev` ela roda pelo plugin em `vite.config.ts`.

> ⚠️ **Ambiente de demonstração.** Preços, prazos e orientações clínicas são ilustrativos e estão marcados como "demonstrativos" na interface. Nenhum pagamento é processado. A autenticação (paciente e admin) **não é segura para produção**.

## Como rodar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build de produção em dist/
npm run preview    # serve o build
```

### Acessos de demonstração

| Área | Usuário | Senha |
|---|---|---|
| Painel administrativo (`/ialabadmin/login`) | `admin` | `Cardoso@2026` |
| Área do paciente (`/minha-conta`) | `paciente@demo.test` | `demo1234` |

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Zustand (estado + persistência) · React Router · Framer Motion · Recharts · Lucide · Sonner.
Fontes (Fraunces + Plus Jakarta Sans) empacotadas localmente via `@fontsource` — nenhuma fonte carregada de terceiros em tempo de execução.

## Rotas

**Loja:** `/` · `/exames` (Comprar exames: todos os exames, check-ups e pacotes; filtro `?categoria=<slug>` e busca `?q=`) · `/exames/:id` · `/resultados` · `/noticias` · `/carrinho` · `/checkout` · `/minha-conta` · `/pedidos` · `/pedidos/:id` · `/favoritos` · `/sobre` · `/contato` · `/faq` · `/politica-de-privacidade` · `/termos-de-uso`

Links antigos `/categorias/:slug` redirecionam para `/exames?categoria=<slug>`. O botão **Acessar meus resultados** abre o portal oficial do laboratório, configurável em *Painel → Configurações → Redes sociais e links*.

**Admin:** `/ialabadmin/login` · `/ialabadmin` · `/ialabadmin/pedidos` · `/ialabadmin/pedidos/:id` · `/ialabadmin/exames` · `/ialabadmin/categorias` · `/ialabadmin/clientes` · `/ialabadmin/financeiro` · `/ialabadmin/banners` · `/ialabadmin/atividades` · `/ialabadmin/configuracoes`

## Estrutura

```
src/
├── data/            ← DADOS INICIAIS EDITÁVEIS (seed)
│   ├── products.json    catálogo de exames (textos, preços, cartões, perguntas)
│   ├── products.ts      monta o catálogo e define quais exames estão publicados
│   ├── categories.ts    categorias
│   ├── orders.ts        gerador de pedidos demonstrativos
│   ├── users.ts         usuários fictícios + credenciais demo
│   ├── banners.ts       banners da home
│   ├── settings.ts      dados institucionais e de contato
│   └── faq.ts           perguntas frequentes
├── store/
│   ├── index.ts         STORE ÚNICO: carrinho, favoritos, pedidos, exames, categorias,
│   │                    banners, configurações, log — persistido no LocalStorage
│   ├── hooks.ts         seletores (catálogo público, carrinho, pedidos do paciente)
│   ├── validate.ts      saneamento de dados corrompidos/importados
│   ├── adminAuth.ts     autenticação administrativa demonstrativa
│   └── adminPrefs.ts    preferências do painel (período, sidebar)
├── lib/             utilitários (busca inteligente, analytics, CSV, máscaras, formatação)
├── components/      ui · layout · product · home · checkout · admin
└── pages/           páginas da loja e pages/admin/*
```

## Vídeos (reels do Instagram)

Os vídeos aparecem em três pontos da narrativa, definidos em `src/data/videos.ts` (`placements`):

| Local | Onde aparece | Conteúdo ideal |
|---|---|---|
| `home` | Galeria **"Por dentro do Cardoso"**, logo após "Por que o Cardoso" | estrutura, equipe, atendimento |
| `journey` | Destaque **"Também atendemos pelo SUS"** em "Etapas para realizar seus exames" | coleta, preparo, jejum |
| `insurance` | Destaque dentro do card **"Faça exames pelo seu convênio"** | convênios |
| `about` | Galeria **"Estrutura em vídeo"** na página Sobre | estrutura, história, empresas |

Seções sem vídeos não são exibidas. Para adicionar:

```bash
# 1. copie os vídeos originais (mp4/mov) para media/videos/  (pasta fora do git)
npm run videos   # 2. gera public/videos/<id>.mp4, <id>-preview.mp4 e <id>.webp
# 3. cole o trecho impresso em src/data/videos.ts e preencha título, descrição, tema e placements
```

O script (requer `ffmpeg`) converte para H.264 até 720p com *faststart*, cria uma prévia muda de 4 s para o hover e escolhe a thumbnail automaticamente. Na página, só as thumbnails são baixadas; a prévia carrega no hover (desktop) e o vídeo completo apenas quando o visitante abre o player.

## Integração loja ↔ painel

Loja e painel leem e escrevem no **mesmo store** (`src/store/index.ts`):

- Compra simulada no checkout → pedido aparece em `/ialabadmin/pedidos` e nos indicadores.
- Alteração de status no admin → atualiza dashboard, histórico e a área do paciente.
- Preço/descrição/categoria editados → refletem no catálogo, detalhes e carrinho.
- Exame ou categoria desativados → deixam de aparecer na loja.
- Banners e configurações → refletem na home, cabeçalho, rodapé e páginas institucionais.
- Abas abertas são sincronizadas via evento `storage`.

## Persistência e dados

- Chave do LocalStorage: `labcardoso:store`.
- **Configurações → Dados da demonstração**: exportar JSON, importar JSON e restaurar dados de demonstração.
- Dados corrompidos ou ausentes são detectados por coleção e restaurados do seed, com aviso ao usuário.
- CPF é sempre armazenado mascarado (só os 2 últimos dígitos); dados de cartão não são armazenados.

## Publicando exames

Todos os exames entram como **rascunho**: só aparecem para quem está logado no painel (`/ialabadmin`).

1. Revise textos, preço, preparo e prazo em `src/data/products.json`.
2. Inclua o slug do exame em `PUBLISHED`, em `src/data/products.ts`.
3. Aumente `DATA_VERSION` em `src/store/seed.ts` e inclua a troca do catálogo no `migrate` de `src/store/index.ts`, para atingir quem já visitou o site.

Publicar pelo painel vale apenas para o navegador em que foi feito.

## Preparado para backend

As ações do store têm assinaturas estáveis (`placeOrder`, `updateProduct`, `updateOrderStatus`, …). Para integrar uma API, substitua a implementação dessas ações por chamadas HTTP e o `persist` por cache/sincronização — os componentes não precisam mudar. A autenticação está isolada em `adminAuth.ts` e nas ações `login/register` do store.

## Deploy

SPA estática. Inclui `vercel.json` e `public/_redirects` (Netlify) para fallback de rotas.
