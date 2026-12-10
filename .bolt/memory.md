# Project memory

## Product intent & audience

- **Kikis** (ex-Shego) — marketplace multi-vendor a ser consolidado a partir de dois projetos: Bolt atual (referência visual, Vite + React + Tailwind, demo com dados fictícios/localStorage) e projeto Lovable `shego` (referência funcional, React + TS + TanStack Router/Query + shadcn/ui).
- Backend real: Laravel `shego-api` (Sanctum cookie session, CSRF, erros RFC 9457 por campo). Sem módulos de vendedor nem admin (vazios) — área `/seller` do Lovable é decorativa; manter como demo claramente assinalada.
- Mercado: **Angola** (Kwanza/Kz, províncias, entrega por entregador parceiro, pagamento na entrega/transferência) — proposto para alinhar com a API, substituindo o contexto Portugal (EUR/MB WAY/Multibanco) do Bolt; confirmação pendente.
- Audiência: compradores, vendedores (demo) e entregadores (área courier real).

## Brand personality & voice

- Português (alinhado a Angola), tom de e-commerce acessível e profissional.
- Cores da marca: azul #02236E (primary), laranja #FD6B01 (accent), branco; conceito de logo: carrinho de compras + wordmark. Ficheiros de logo originais não entregues — usar wordmark/favicon provisório SVG (proposta pendente de aprovação).

## Visual design & UX direction

- Design system do Bolt preservado e repintado para Kikis: tipografia Inter, cantos suaves, microinterações, grelhas responsivas, 4px grid, estados de carregamento/vazio/erro com repetição (nunca dados fictícios passados por reais).
- Tailwind nos componentes; CSS global do Lovable a eliminar (apenas Tailwind directives, fonte, reset, tokens).
- Páginas: manter do Bolt (Início, Catálogo, Produto, Carrinho, Checkout, Conta, Vendedor, 404) + recuperar do Lovable (Login, Registo, recuperar/reset password, verificação de e-mail, Encomendas lista+detalhe, Favoritos, Entregador). Sem painel admin.

## Decisions, constraints & rationale

- Stack: Vite + React (TS), JSX, Tailwind, lucide-react, alias `@/` → `src/` (ver `.bolt/prompt`).
- Dependências extra aprovadas por necessidade: `@tanstack/react-query` + `sonner` — a camada de API do Lovable depende de caching/estado de servidor.
- Importar do Lovable sem alterar contratos: `api.ts`, `auth.tsx`, `shop-api`, `orders-api`, `catalog`, e `MarketplaceProvider` (carrinho/favoritos: localStorage no visitante, fusão única no login, atualizações otimistas com reversão).
- API real: `GET geo/provinces`, `categories`, `products` (filtros q/category/price/on_sale/rating/featured/sort/page), `products/{slug}` + related; auth completa; carrinho, favoritos, moradas (CRUD + predefinida), `geo/reverse`, checkout com `Idempotency-Key` (exige e-mail verificado), encomendas (cancelamento, código de entrega), courier (reclamar/recolher/confirmar).
- Regras de negócio da API: preços em cêntimos, máx. 10 unidades/linha, sub-encomendas por loja (multi-vendor), estados `placed/completed/cancelled`.
- URL da API via `VITE_API_URL`; sem ligação → estados de erro com retry.
- Checkout reconstruído no visual Bolt sobre a lógica real (moradas, províncias, pagamento na entrega/transferência, idempotência, bloqueio sem e-mail verificado).
- Pasta `.audit/` (repositórios de análise) a apagar no fim; originais intactos.

## Open questions & assumptions

- **Confirmação pendente (1):** alinhamento com mercado Angola (Kz, províncias) em vez de Portugal.
- **Confirmação pendente (2):** logótipo provisório (carrinho + wordmark, azul/laranja) até envio dos ficheiros originais.
- API tem de estar acessível; verificação de e-mail depende do servidor de correio do backend.
- Vendedor e admin não suportados pela API — vendedor permanece demo; admin fora do âmbito.