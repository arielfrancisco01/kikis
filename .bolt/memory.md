# Project memory

## Product intent & audience

- **Shego** — marketplace e-commerce (tipo AliExpress/Shopee) para o mercado português; reconstrução completa a partir de site anterior offline (shego.netlify.app, inacessível; projeto local em branco).
- Audiência: compradores online em Portugal + vendedores (existe bloco de captação e área de vendedor).
- Âmbito atual: demonstração funcional front-end (carrinho, favoritos, encomendas persistidos em localStorage); pagamento claramente marcado como demo, sem pagamentos reais.
- Próxima fase planeada: ligar a backend real (Supabase) com autenticação, vendedores e pagamentos.

## Brand personality & voice

- Português de Portugal em toda a UI ("portes grátis", "MB WAY", "artigos").
- Tom de e-commerce acessível e dinâmico (oferta relâmpago, contador, urgência) mas com acabamento profissional.

## Visual design & UX direction

- Identidade: verde próprio do Shego como cor de marca; tipografia Inter.
- Estilo: animações subtis, layouts totalmente responsivos, visual moderno não genérico.
- Padrões implementados (referência para consistência):
  - Home: banner rotativo, ofertas com contador, categorias de acesso rápido, secções (mais vendidos, descontos, novidades, recomendações).
  - Catálogo: grelha responsiva; filtros em painel lateral no desktop, folha deslizante (bottom sheet) no mobile; estados de carregamento e vazio.
  - Produto: galeria, variações cor/tamanho, avaliações, produtos relacionados.
  - Checkout: endereço → entrega → pagamento (cartão, MB WAY, referência Multibanco) → confirmação com nº de encomenda.
  - Área do vendedor: dashboard com métricas, gráfico semanal, tabelas de produtos/encomendas.
- 24 produtos de catálogo com fotografias reais (sem placeholders).
- Navegação por categoria em breadcrumbs nas páginas de produto.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, lucide-react, alias `@/` → `src/` (ver `.bolt/prompt`); sem pacotes extra de UI/ícones.
- Persistência client-side via localStorage para carrinho, favoritos e encomendas — suficiente para a fase demo antes do Supabase.
- Pagamentos apenas simulados, identificados como demonstração (sem gateway real nesta fase).
- Build de produção verificado sem erros; revisões finais incluíram correção de classes Tailwind inválidas e breadcrumbs.

## Open questions & assumptions

- Site antigo (shego.netlify.app) pode voltar a estar acessível — reutilizar algo dele se o utilizador pedir.
- Supabase assumido como backend alvo, mas não confirmado pelo utilizador.
- Regras de portes grátis (limiar) e métodos de pagamento ainda são valores de demonstração, não reais.