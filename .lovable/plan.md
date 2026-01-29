
# Plano de Redesign Visual - Grow Up Escola Bilíngue

## Objetivo
Transformar o visual atual (cores verde floresta + tipografia clássica Playfair Display) em um design moderno, vibrante e profissional usando a paleta oficial da marca, nova tipografia rounded (Fredoka), wave dividers, e microanimações — sem alterar estrutura ou copy.

---

## Fase 1: Sistema de Design Base

### 1.1 Atualização de Cores (`src/index.css`)

**Paleta Atual → Nova Paleta:**

| Token | Atual (HSL) | Novo (HEX → HSL) |
|-------|-------------|------------------|
| `--primary` | Forest Green 152° | Primary Blue #295DA6 → `217 60% 41%` |
| `--secondary` | Bege 35° | Sky BG #DFEFF8 → `197 59% 92%` |
| `--accent` | Âmbar 38° | Highlight Yellow #F6D539 → `47 91% 59%` |
| `--destructive/CTA` | Red 0° | Accent Red #DA212B → `357 74% 49%` |
| `--success` | Green 152° | Secondary Green #2CA346 → `133 58% 40%` |
| `--background` | Warm 40° | Base #F9FAFB → `210 20% 98%` |
| `--foreground` | Dark 220° | Text Strong #111111 → `0 0% 7%` |
| `--muted-foreground` | Gray 220° | Text Muted #5F5B5C → `0 2% 36%` |
| `--border` | Warm 35° | Border #CFCFCD → `60 1% 81%` |

**Novos tokens para tints de seção:**
```css
--section-blue: 217 35% 91%;    /* #DFE7F2 */
--section-sky: 197 59% 92%;     /* #DFEFF8 */
--section-green: 133 35% 90%;   /* #DFF1E3 */
--section-yellow: 47 75% 94%;   /* #FEF9E1 */
--section-red: 357 55% 92%;     /* #F9DEDF */
```

### 1.2 Nova Tipografia

**Atual:**
- Display: Playfair Display (serif clássica)
- Body: Inter

**Novo:**
- Display: Fredoka (rounded, moderna, amigável)
- Body: Inter (mantido)

**Ajustes de sizing:**
```css
.heading-display {
  font-size: clamp(2rem, 5vw, 3.5rem);  /* 32-56px */
  line-height: 1.1;
  font-weight: 700;
}

.heading-section {
  font-size: clamp(1.75rem, 4vw, 2.5rem);  /* 28-40px */
  line-height: 1.15;
  font-weight: 700;
}
```

### 1.3 Atualização de Sombras e Border Radius

**Novos valores:**
```css
--radius: 1.25rem;           /* 20px para cards */
--radius-input: 0.875rem;    /* 14px para inputs */
--radius-button: 9999px;     /* full para botões */

--card-shadow: 0 4px 24px -8px rgba(41, 93, 166, 0.08);
--card-shadow-hover: 0 12px 32px -8px rgba(41, 93, 166, 0.15);
```

---

## Fase 2: Componentes Visuais Novos

### 2.1 Wave Dividers (`src/components/shared/WaveDivider.tsx`)

Componente SVG responsivo para transições entre seções:

```text
┌─────────────────────────────────────────┐
│           Seção Sky BG                  │
└─────────────────────────────────────────┘
   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~  ← Wave SVG
┌─────────────────────────────────────────┐
│           Seção Green BG                │
└─────────────────────────────────────────┘
```

Props: `variant` (wave, curve, slope), `color` (tint), `flip` (top/bottom)

### 2.2 Floating Blobs (`src/components/shared/FloatingBlobs.tsx`)

Shapes animados para o Hero com Framer Motion:
- 2-3 círculos com gradientes da paleta
- Opacity: 0.12-0.18
- Loop animation: 10-14s, ease-in-out
- Escala: 150-300px
- Posição: absolute, z-index -1

### 2.3 Atualização de Componentes Existentes

**Hero.tsx:**
- Background gradient: `linear-gradient(135deg, #DFEFF8 0%, #DFE7F2 50%, #FEF9E1 100%)`
- Headline com 2 tons: `<span className="text-primary">Grow Up</span>`
- Adicionar FloatingBlobs no variant="home"
- CTA vermelho com glow no hover

**TrustBar.tsx:**
- Transformar em badges/pílulas coloridas
- Cada item com background tint diferente
- Ícones com cores primárias

**CardCiclo.tsx:**
- Labels coloridas por ciclo:
  - Berçário: #2CA346 (green)
  - Infantil: #2B94CF (sky)
  - Fundamental: #295DA6 (blue)
- Border radius 24px
- Hover: translateY(-4px) + shadow elevada

**DepoimentosCarousel.tsx:**
- Fundo da seção: #DFE7F2
- Cards brancos com borda e 5 estrelas amarelas
- Quote icon em primary blue

**FAQAccordion.tsx:**
- Fundo seção: #DFEFF8
- Cards com radius 20px
- Trigger com font-family Fredoka

**CTASection.tsx (variant dark):**
- Gradient: `linear-gradient(135deg, #295DA6 0%, #2B94CF 100%)`
- Wave divider no topo
- Botão branco com texto primary

**MultiStepForm.tsx:**
- Progress bar com cores da marca
- Inputs com radius 14px e border mais suave
- Botão CTA vermelho consistente
- Estados de hover/focus com ring primary

**Header.tsx:**
- Sticky com backdrop-filter: blur(12px)
- Background: rgba(249, 250, 251, 0.85) quando scrolled
- CTA button vermelho
- Logo placeholder → adicionar suporte para imagem

**Footer.tsx:**
- Background: #DFE7F2 (blue tint)
- Organização em grid mais limpo
- Ícones sociais com hover colorido

---

## Fase 3: Implementação por Página

### 3.1 Home (Index.tsx)

```text
┌──────────────────────────────────────────────────────────┐
│ HERO                                                      │
│ Gradient BG + Floating Blobs + Headline 2 tons + 2 CTAs  │
└──────────────────────────────────────────────────────────┘
   ~~~~~~~~~~~~~ Wave (white) ~~~~~~~~~~~~~
┌──────────────────────────────────────────────────────────┐
│ TRUST BAR - Pills/Badges coloridos                       │
│ BG: White                                                │
└──────────────────────────────────────────────────────────┘
   ~~~~~~~~~~~~~ Wave (sky) ~~~~~~~~~~~~~
┌──────────────────────────────────────────────────────────┐
│ CICLOS - Cards com labels coloridas                      │
│ BG: #DFEFF8 (Sky)                                        │
└──────────────────────────────────────────────────────────┘
   ~~~~~~~~~~~~~ Wave (white) ~~~~~~~~~~~~~
┌──────────────────────────────────────────────────────────┐
│ DIFERENCIAIS - Grid com cards alternando tints           │
│ BG: White                                                │
└──────────────────────────────────────────────────────────┘
   ~~~~~~~~~~~~~ Wave (green) ~~~~~~~~~~~~~
┌──────────────────────────────────────────────────────────┐
│ METODOLOGIA SPLIT                                        │
│ BG: #DFF1E3 (Green)                                      │
└──────────────────────────────────────────────────────────┘
   ~~~~~~~~~~~~~ Wave (blue) ~~~~~~~~~~~~~
┌──────────────────────────────────────────────────────────┐
│ DEPOIMENTOS - Cards brancos + estrelas                   │
│ BG: #DFE7F2 (Blue)                                       │
└──────────────────────────────────────────────────────────┘
   ~~~~~~~~~~~~~ Wave (white) ~~~~~~~~~~~~~
┌──────────────────────────────────────────────────────────┐
│ GALERIA                                                  │
│ BG: White                                                │
└──────────────────────────────────────────────────────────┘
   ~~~~~~~~~~~~~ Wave (yellow) ~~~~~~~~~~~~~
┌──────────────────────────────────────────────────────────┐
│ SEO LOCAL                                                │
│ BG: #FEF9E1 (Yellow - uso pontual)                       │
└──────────────────────────────────────────────────────────┘
   ~~~~~~~~~~~~~ Wave (sky) ~~~~~~~~~~~~~
┌──────────────────────────────────────────────────────────┐
│ FAQ                                                      │
│ BG: #DFEFF8 (Sky)                                        │
└──────────────────────────────────────────────────────────┘
   ~~~~~~~~~~~~~ Wave (gradient) ~~~~~~~~~~~~~
┌──────────────────────────────────────────────────────────┐
│ CTA FINAL - Gradient Blue→Sky + Botão branco             │
└──────────────────────────────────────────────────────────┘
```

### 3.2 Páginas de Ciclo (Berçário, Infantil, Fundamental)

- Hero com cor de acento do ciclo
- Seções em zig-zag (SectionSplit alternando imagePosition)
- Wave dividers entre seções
- Labels e badges na cor do ciclo

### 3.3 Contato

- Card central destacado com shadow elevada
- Form com progress bar animada (stepped gradient)
- Botão WhatsApp com animação pulse sutil

---

## Fase 4: Microanimações (Framer Motion)

### 4.1 Animações On-Scroll

```typescript
const fadeInUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" }
};
```

### 4.2 Stagger para Grids

```typescript
const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};
```

### 4.3 Hover Effects

```typescript
const cardHover = {
  rest: { y: 0, boxShadow: "var(--card-shadow)" },
  hover: { 
    y: -4, 
    boxShadow: "var(--card-shadow-hover)",
    transition: { duration: 0.3 }
  }
};

const iconHover = {
  rest: { rotate: 0 },
  hover: { rotate: 4, transition: { duration: 0.2 } }
};

const ctaHover = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.02,
    boxShadow: "0 10px 30px rgba(218, 33, 43, 0.25)"
  }
};
```

### 4.4 Floating Blobs

```typescript
const floatAnimation = {
  animate: {
    y: [0, -15, 0],
    x: [0, 8, 0],
    scale: [1, 1.02, 1],
  },
  transition: {
    duration: 12,
    repeat: Infinity,
    ease: "easeInOut"
  }
};
```

---

## Fase 5: Acessibilidade e Performance

### 5.1 Contraste WCAG AA

Todas as combinações de texto/fundo serão validadas:
- Text Strong #111111 sobre fundos claros: ratio 15:1+
- CTA Red #DA212B com texto branco: ratio 4.6:1

### 5.2 Estados de Foco

```css
:focus-visible {
  outline: 2px solid #295DA6;
  outline-offset: 2px;
  border-radius: var(--radius);
}
```

### 5.3 Performance

- Waves/blobs como SVGs inline (não imagens)
- Animações com `will-change: transform`
- `prefers-reduced-motion` para desativar animações

---

## Arquivos a Modificar

| Arquivo | Alterações |
|---------|------------|
| `src/index.css` | Nova paleta, tipografia, tokens, classes utilitárias |
| `tailwind.config.ts` | Cores, fontes, radius, shadows, animações |
| `index.html` | Link para fonte Fredoka |
| `src/components/shared/WaveDivider.tsx` | **NOVO** - Componente wave |
| `src/components/shared/FloatingBlobs.tsx` | **NOVO** - Blobs animados |
| `src/components/layout/Header.tsx` | Blur effect, CTA vermelho |
| `src/components/layout/Footer.tsx` | Fundo tint, organização |
| `src/components/shared/Hero.tsx` | Gradient, blobs, headline 2 tons |
| `src/components/shared/TrustBar.tsx` | Pills/badges coloridos |
| `src/components/shared/CardCiclo.tsx` | Labels coloridas por ciclo |
| `src/components/shared/GridDiferenciais.tsx` | Cards com tints alternados |
| `src/components/shared/SectionSplit.tsx` | Fundos tint, wave dividers |
| `src/components/shared/DepoimentosCarousel.tsx` | Fundo blue, estrelas |
| `src/components/shared/FAQAccordion.tsx` | Fundo sky, typography |
| `src/components/shared/CTASection.tsx` | Gradient, wave, botão branco |
| `src/components/shared/GaleriaPreview.tsx` | Radius consistente |
| `src/components/shared/MultiStepForm.tsx` | Progress bar colorida, CTA vermelho |
| `src/pages/Index.tsx` | Waves entre seções, backgrounds |
| `src/pages/Bercario.tsx` | Cor accent verde |
| `src/pages/EducacaoInfantil.tsx` | Cor accent sky |
| `src/pages/Fundamental.tsx` | Cor accent blue |
| `src/pages/Contato.tsx` | Card destacado, form styling |
| + Demais páginas | Background tints, waves |

---

## Sequência de Implementação

1. **Base:** `index.css` + `tailwind.config.ts` + Fredoka font
2. **Componentes novos:** WaveDivider + FloatingBlobs
3. **Layout:** Header + Footer
4. **Shared components:** Hero → TrustBar → Cards → Sections
5. **Pages:** Home → Ciclos → Contato → Demais
6. **Polish:** Animações fine-tuning + acessibilidade

---

## Critérios de Aceite

- [ ] Paleta oficial (#295DA6, #2B94CF, #2CA346, #F6D539, #DA212B) aplicada consistentemente
- [ ] Fredoka nos headings, Inter no body
- [ ] Seções alternando fundos tint (nunca 2 iguais consecutivas)
- [ ] Wave dividers entre todas as seções principais
- [ ] CTAs vermelhos com glow no hover
- [ ] Cards com hover translateY(-4px) + shadow
- [ ] FloatingBlobs no Hero home
- [ ] Header sticky com blur
- [ ] Animações suaves (0.3-0.6s), sem lag
- [ ] Mobile: touch targets 44px+, texto legível
- [ ] Contraste AA em todas as combinações
- [ ] Performance: animações não impactam scroll

