# Grow Up Foundation

Você é um Product Designer + UX Writer + Tech Lead. Vamos criar a ETAPA 1 (ESQUELETO) do novo site da Grow Up Escola Bilíngue com foco em conversão (“Agendar Visita”) e base forte para SEO. 
Entregue: (1) PRD etapa 1 completo, (2) sitemap + URLs, (3) wireframe textual de cada página com hierarquia de seções, (4) lista de componentes reutilizáveis, (5) regras de navegação/CTAs, (6) requisitos técnicos e critérios de aceite.
NÃO escreva textos finais de copy (isso é etapa 2). Use apenas placeholders de conteúdo (ex.: [Headline], [Subheadline], [Prova Social], [CTA], [Imagem 1]) e indique intenção de cada bloco.

CONTEXTO E OBJETIVO
- Público: pais e responsáveis buscando escola bilíngue (educação infantil e fundamental I).
- Objetivo principal: gerar leads para visita/tour (WhatsApp e formulário).
- Objetivos secundários: reforçar autoridade, diferenciar metodologia, melhorar performance e SEO local.
- Tom: premium, acolhedor, organizado, claro, sem infantilizar o design.

STACK E PADRÕES
- Implementar em React + Tailwind + Framer Motion (mobile-first).
- Acessibilidade: WCAG (contraste, labels, navegação por teclado).
- Performance: imagens WebP/AVIF, lazy-load, LCP otimizado, evitar carrosséis pesados.
- SEO técnico base: HTML semântico, meta placeholders, canonical, sitemap.xml, robots.txt, OpenGraph, JSON-LD (School/LocalBusiness), heading structure (H1 único), breadcrumbs quando aplicável.

INFORMAÇÕES VARIÁVEIS (usar placeholders)
- [Cidade/Região], [Endereço], [WhatsApp], [Telefone], [Email], [Instagram], [Mapa Google], [Horários], [Links de campanhas], [Fotos reais]

DECISÕES DE PRODUTO (assumir como padrão na etapa 1)
- CTA principal único e consistente: “Agendar Visita”.
- Header limpo com CTA; redes sociais somente no footer.
- Formulário multi-step (etapa 1: Nome + WhatsApp; etapa 2: idade/série + melhor horário).
- Páginas por ciclo com nomenclatura padronizada (definir no PRD como regra, ex.: “Berçário (Baby)”, “Infantil (Kids)”, “Fundamental I (Primary)” OU PT-BR puro, mas sempre consistente).

ESCOPO DO SITE (ETAPA 1)
1) Home (funil principal)
2) Páginas de ciclo (3): /bercario/ | /infantil/ | /fundamental-i/ (ou padrão híbrido, mas defina URLs limpas)
3) Metodologia / Bilíngue Imersivo (página única)
4) Estrutura (galeria + blocos por ambiente)
5) Sobre a Escola (manifesto + equipe)
6) Contato / Agendar Visita (página de conversão)
7) Blog/Conteúdos (estrutura pronta, sem artigos ainda)
8) Páginas obrigatórias: Política de Privacidade, Termos (placeholders)

REQUISITOS DE CONVERSÃO
- CTA “Agendar Visita” no header, hero, meio da página e final (sem poluir).
- Botão WhatsApp flutuante com 2 opções: “Agendar visita” e “Tirar dúvidas”.
- Páginas de ciclo devem ter CTA acima da dobra e após prova social.
- Elementos de confiança (Trust Bar) na Home: [selos], [números], [depoimentos], [parcerias] (placeholders).

REQUISITOS DE CONTEÚDO (apenas estrutura)
- Defina exatamente quais seções cada página terá e em que ordem (wireframe textual).
- Para cada seção: objetivo, elementos (texto, imagem, botão), e componente sugerido.
- Defina slots de prova social: Depoimentos (mín. 6 slots), Fotos reais (mín. 20 slots no total com categorias), FAQ (mín. 8 perguntas).

SEO NA ESTRUTURA (ETAPA 1)
- Defina mapa de keywords por página (apenas placeholders: [keyword primária], [secundárias]) e intenção de busca.
- Estruture URLs, headings e internos links (Home -> ciclos -> agendar).
- Preparar Blog com categorias e páginas de tag.
- Incluir seção “Localização” com [Mapa Google] e NAP (Name/Address/Phone) padronizado no footer.
- Preparar schema JSON-LD e campos necessários.

COMPONENTES REUTILIZÁVEIS (lista mínima)
- HeaderSticky, Footer, Hero, TrustBar, CardCiclo, GridDiferenciais, SectionSplit (imagem/texto), Galeria, DepoimentosCarousel (leve, sem peso), FAQAccordion, CTASection, MultiStepForm, WhatsAppFloatingButton, Breadcrumbs, BlogCard, LeadModal (opcional).

CRITÉRIOS DE ACEITE (CHECKLIST)
- Mobile-first validado (breakpoints definidos).
- Navegação consistente e sem links quebrados (mapa completo).
- CTA principal presente e coerente em todas as páginas.
- Form multi-step funcionando com validação e mensagens.
- Placeholders de SEO prontos em todas as páginas (title, description, H1, OG).
- Performance: evitar sliders pesados; imagens otimizadas; lazy-load.
- Acessibilidade: labels, foco visível, contraste.

FORMATO DA RESPOSTA
1) PRD Etapa 1 (visão geral + requisitos)
2) Sitemap + URLs
3) Wireframe textual por página (ordem das seções)
4) Componentes + estados (desktop/mobile)
5) SEO base (mapa de páginas x intenção + schema + NAP)
6) Critérios de aceite + riscos e dependências

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://growupescola.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d0dfe22b-53c0-4147-8d8c-9e6d26184450).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
