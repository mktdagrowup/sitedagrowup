
# Plano Mobile-First com Visual de App - Grow Up

## Objetivo
Transformar o site atual em uma experiência mobile-first com "cara de app": navegação simplificada, barra de ações fixa no rodapé, cards em carrossel horizontal, header compacto com drawer e foco máximo em conversão.

---

## Fase 1: Ajustes de Grid e Espaçamento Mobile

### 1.1 Atualizações em `src/index.css`

Adicionar novas utilidades mobile-first:

```css
/* Container mobile */
.container-custom {
  @apply mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8;
  /* Mobile: 16px padding = px-4 */
}

/* Section padding mobile-first */
.section-padding-mobile {
  padding-top: 2rem;      /* 32px mobile */
  padding-bottom: 2rem;
}

@screen md {
  .section-padding-mobile {
    padding-top: 4rem;    /* 64px tablet */
    padding-bottom: 4rem;
  }
}

@screen lg {
  .section-padding-mobile {
    padding-top: 6rem;    /* 96px desktop */
    padding-bottom: 6rem;
  }
}

/* Safe area para iPhone */
.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom, 0);
}
```

---

## Fase 2: Header Compacto + Drawer Mobile

### 2.1 Novo Header Mobile (`src/components/layout/Header.tsx`)

Alterações:
- Reduzir altura para 56-64px
- Remover CTA do header mobile (vai para barra fixa)
- Menu hamburger mais proeminente
- Drawer em sheet lateral (não dropdown)

```text
┌────────────────────────────────────────┐
│ 🔵 Logo          [☰ Menu]              │  56px
└────────────────────────────────────────┘
```

### 2.2 Mobile Drawer Content

```text
┌────────────────────────────────────────┐
│ [X] Fechar                             │
├────────────────────────────────────────┤
│ 🏠 Home                                │
│ ▼ Ciclos                               │
│    ├ Berçário                          │
│    ├ Educação Infantil                 │
│    └ Fundamental I                     │
│ 📘 Metodologia                         │
│ 🏫 Estrutura                           │
│ ℹ️ Sobre                               │
│ 📝 Blog                                │
├────────────────────────────────────────┤
│ [🔴 Agendar Visita]     [💬 WhatsApp]  │
├────────────────────────────────────────┤
│ 📞 (11) 4996-1437                      │
│ ✉️ contato@growupescola.com.br         │
│ 📍 R. Japão, 1058 - Santo André        │
└────────────────────────────────────────┘
```

---

## Fase 3: Bottom Action Bar (CRÍTICO)

### 3.1 Novo Componente `src/components/shared/BottomActionBar.tsx`

Barra fixa no rodapé com 2 botões:

```text
┌────────────────────────────────────────┐
│ [🔴 Agendar Visita]  [💬 WhatsApp]     │  64-72px
└────────────────────────────────────────┘
                 ↑ safe-area-inset-bottom
```

Especificações:
- Altura: 64-72px + safe-area
- Position: fixed bottom-0
- Z-index: 50
- Background: white com blur sutil
- Border-top: 1px
- Primário: vermelho #EF4444 (Agendar Visita)
- Secundário: outline azul #2563EB (WhatsApp)
- WhatsApp link: `https://wa.me/5511939466440?text=...`

### 3.2 Atualizar Layout

Adicionar padding-bottom no main para não sobrepor conteúdo:

```jsx
<main className="flex-1 pt-16 pb-20 md:pb-0">
  {children}
</main>
```

### 3.3 Ocultar WhatsAppFloat no Mobile

Já que teremos a barra de ações, ocultar o float no mobile:

```jsx
<div className="hidden md:block">
  <WhatsAppFloat />
</div>
```

---

## Fase 4: Hero Mobile Otimizado

### 4.1 Alterações em `src/components/shared/Hero.tsx`

Mobile:
- H1: 32-40px (já no heading-display, ajustar clamp)
- Subheadline: max 2 linhas
- Imagem com aspect-ratio 4:5 no mobile
- Remover CTAs do hero mobile (barra fixa cobre)
- Floating blobs menores no mobile

```text
┌────────────────────────────────────────┐
│        [Imagem 4:5]                    │
│                                        │
│   "Onde o futuro do seu               │
│    filho começa em                     │
│    dois idiomas"                       │
│                                        │
│   Subheadline curta...                 │
└────────────────────────────────────────┘
```

---

## Fase 5: Cards em Carrossel Horizontal

### 5.1 Ciclos - Carrossel Snap

Atualizar a seção de ciclos em `Index.tsx`:

```jsx
{/* Mobile: horizontal scroll */}
<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 md:grid md:grid-cols-3 md:overflow-visible md:mx-0 md:px-0">
  {ciclos.map((ciclo) => (
    <div className="snap-center shrink-0 w-[85%] md:w-auto">
      <CardCiclo {...ciclo} />
    </div>
  ))}
</div>
```

### 5.2 Novo CSS para Scroll Snap

```css
/* Hide scrollbar but keep functionality */
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Scroll snap */
.snap-x {
  scroll-snap-type: x mandatory;
}
.snap-center {
  scroll-snap-align: center;
}
```

### 5.3 Diferenciais - 2 Colunas Mobile

Atualizar `GridDiferenciais.tsx`:

```jsx
<div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-6">
```

### 5.4 Depoimentos - Carrossel Horizontal

Atualizar `DepoimentosCarousel.tsx` para usar scroll-snap nativo em vez de Embla (mais leve):

```jsx
<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 hide-scrollbar md:grid md:grid-cols-3">
```

---

## Fase 6: Formulário Mobile Otimizado

### 6.1 Alterações em `MultiStepForm.tsx`

- Card com radius 20-24px ✓ (já tem rounded-3xl)
- Inputs altura 48-56px → aumentar de h-12 para h-14
- Botão "Continuar" sempre visível
- Após sucesso: adicionar botão "Ir para WhatsApp"

```jsx
{isSuccess && (
  <div>
    {/* ... sucesso ... */}
    <a 
      href="https://wa.me/5511939466440?text=..."
      className="btn-cta-secondary w-full mt-4"
    >
      💬 Falar no WhatsApp agora
    </a>
  </div>
)}
```

---

## Fase 7: Tipografia e Espaçamento Mobile

### 7.1 Ajustar heading-display para mobile

```css
.heading-display {
  font-size: clamp(1.75rem, 6vw, 3.5rem);  /* 28px → 56px */
  /* antes: clamp(2rem, 5vw, 3.5rem) */
}

.heading-section {
  font-size: clamp(1.5rem, 5vw, 2.5rem);   /* 24px → 40px */
}
```

### 7.2 Line-height Mobile

```css
body {
  @apply leading-relaxed;  /* 1.625 */
}

.heading-display, .heading-section {
  line-height: 1.15;
}
```

---

## Fase 8: Performance e Microanimações

### 8.1 Tap Feedback

Adicionar active state para botões mobile:

```css
.btn-cta-primary:active,
.btn-cta-secondary:active {
  transform: scale(0.98);
  transition: transform 0.1s;
}
```

### 8.2 Drawer Animation

Usar Framer Motion com slide suave:

```jsx
<motion.div
  initial={{ x: '100%' }}
  animate={{ x: 0 }}
  exit={{ x: '100%' }}
  transition={{ type: 'spring', damping: 30, stiffness: 300 }}
>
```

### 8.3 Reduced Motion

Já implementado em `index.css` ✓

---

## Arquivos a Criar/Modificar

| Arquivo | Ação | Alterações |
|---------|------|------------|
| `src/components/shared/BottomActionBar.tsx` | **CRIAR** | Barra fixa com 2 CTAs |
| `src/components/layout/Layout.tsx` | Modificar | Adicionar BottomActionBar + padding-bottom |
| `src/components/layout/Header.tsx` | Modificar | Altura 56px, drawer sheet, sem CTA mobile |
| `src/components/shared/Hero.tsx` | Modificar | Layout mobile-first, ocultar CTAs mobile |
| `src/components/shared/WhatsAppFloat.tsx` | Modificar | Ocultar no mobile (hidden md:block) |
| `src/index.css` | Modificar | Safe-area, scroll-snap, tap feedback, heading sizes |
| `src/pages/Index.tsx` | Modificar | Carrossel horizontal para ciclos |
| `src/components/shared/GridDiferenciais.tsx` | Modificar | 2 colunas mobile |
| `src/components/shared/DepoimentosCarousel.tsx` | Modificar | Scroll-snap nativo |
| `src/components/shared/CardCiclo.tsx` | Modificar | Ajustes de tamanho mobile |
| `src/components/shared/MultiStepForm.tsx` | Modificar | Inputs maiores, botão WhatsApp pós-sucesso |
| `src/components/shared/TrustBar.tsx` | Modificar | Layout 2x2 mobile |

---

## Estrutura Visual Final (Mobile)

```text
┌────────────────────────────────────────┐
│ 🔵 Logo          [☰]                   │ Header 56px
├────────────────────────────────────────┤
│                                        │
│   ╭──────────────────────────────╮     │
│   │     [Imagem Hero 4:5]        │     │
│   ╰──────────────────────────────╯     │
│                                        │
│   "Onde o futuro do seu filho         │
│    começa em dois idiomas"             │
│                                        │
│   Subheadline...                       │
│                                        │
├────────────────────────────────────────┤
│ [Trust Pills - 2x2 grid]               │
├────────────────────────────────────────┤
│ ~~~~~~~~~~~~ wave ~~~~~~~~~~~~         │
├────────────────────────────────────────┤
│ "Educação bilíngue para cada fase"     │
│                                        │
│ ┌──────┐ ┌──────┐ ┌──────┐            │
│ │Card1 │→│Card2 │→│Card3 │ ← snap     │
│ │      │ │      │ │      │            │
│ └──────┘ └──────┘ └──────┘            │
├────────────────────────────────────────┤
│ ~~~~~~~~~~~~ wave ~~~~~~~~~~~~         │
├────────────────────────────────────────┤
│ "Por que famílias escolhem..."         │
│                                        │
│ ┌─────┐ ┌─────┐                       │
│ │ 🌐  │ │ 👥  │                       │
│ └─────┘ └─────┘  ← 2 colunas          │
│ ┌─────┐ ┌─────┐                       │
│ │ 🛡️  │ │ 📚  │                       │
│ └─────┘ └─────┘                       │
│        ...                             │
├────────────────────────────────────────┤
│         ... mais seções ...            │
│                                        │
│                                        │
│                                        │
├────────────────────────────────────────┤
│ [🔴 Agendar Visita] [💬 WhatsApp]      │ Fixed 72px
└────────────────────────────────────────┘
```

---

## Critérios de Aceite

- [ ] Header mobile: 56-64px, sem CTA, drawer lateral
- [ ] Bottom Action Bar: 64-72px, 2 botões, safe-area
- [ ] Hero mobile: H1 32px, imagem 4:5, CTAs ocultos
- [ ] Ciclos: carrossel horizontal com snap
- [ ] Diferenciais: grid 2 colunas mobile
- [ ] Depoimentos: scroll horizontal leve
- [ ] Form: inputs 48-56px, botão WhatsApp pós-sucesso
- [ ] WhatsAppFloat: oculto no mobile
- [ ] Padding lateral: 16-20px consistente
- [ ] Wave dividers: funcionando no mobile
- [ ] Tap feedback: scale 0.98 em botões
- [ ] Performance: scroll suave, sem lag
- [ ] Safe-area: respeitada no iPhone
