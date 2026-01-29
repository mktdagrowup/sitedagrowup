
# Plano: Hero com Carrossel de 3 Imagens Flutuantes

## Objetivo
Criar um efeito visual premium no Hero com 3 imagens em carrossel flutuante, transmitindo profissionalismo e confianca. As imagens terao movimento sutil e rotacao automatica, criando dinamismo sem pesar a performance.

---

## Conceito Visual

O Hero tera 3 imagens sobrepostas em camadas, com efeito de "cartas empilhadas" flutuantes que rotacionam automaticamente:

```text
Desktop:
                                    ╭─────────────────╮
                                   │                  │  ← Imagem 3 (fundo)
                                   │  ╭────────────╮  │
                                   │ │              │ │  ← Imagem 2 (meio)
                                   │ │ ╭─────────╮ │ │
         Headline                  │ │ │ ATIVA   │ │ │  ← Imagem 1 (frente)
         Subheadline               │ │ └─────────┘ │ │
         [CTAs]                    │ └────────────┘  │
                                   └─────────────────╯

Mobile:
       ╭────────────╮
       │            │  ← Stack vertical
       │  ╭──────╮  │     com 3 cards
       │ │ ATIVA │ │
       │ └──────┘  │
       └────────────╯
       
       Headline
       Subheadline
```

---

## Componente: `HeroCarousel`

### Novo Arquivo: `src/components/shared/HeroCarousel.tsx`

**Props:**
```typescript
interface HeroCarouselProps {
  images: {
    src: string;
    alt: string;
  }[];
  autoPlayInterval?: number; // default 4000ms
}
```

**Comportamento:**
1. **Autoplay**: Rotacao automatica a cada 4 segundos
2. **Animacao flutuante**: Cada imagem flutua suavemente (translate Y)
3. **Stack visual**: Imagens empilhadas com rotacao e escala decrescente
4. **Transicao suave**: Fade + scale ao trocar imagem ativa

### Estrutura Visual das Imagens

```typescript
// Cada imagem tem posicionamento diferente
const imagePositions = [
  { rotate: -3, x: 0, y: 0, scale: 1, zIndex: 3 },      // Frente (ativa)
  { rotate: 4, x: 20, y: -10, scale: 0.92, zIndex: 2 }, // Meio
  { rotate: -6, x: -15, y: 15, scale: 0.85, zIndex: 1 }, // Fundo
];
```

### Animacao Flutuante com Framer Motion

```typescript
// Cada imagem flutua independentemente
const floatAnimation = {
  animate: {
    y: [0, -8, 0],
    rotate: [baseRotate, baseRotate + 1, baseRotate],
  },
  transition: {
    duration: 4 + index * 0.5, // Duracao escalonada
    repeat: Infinity,
    ease: "easeInOut",
  },
};
```

---

## Atualizacoes no Hero.tsx

### Alteracoes:

1. **Nova prop `images`**: Array de 3 imagens
2. **Substituir imagem unica** por `<HeroCarousel />` no variant="home"
3. **Mobile**: Manter carrossel mas menor
4. **Desktop**: Composicao empilhada com decoracoes

### Hero Props Atualizadas:

```typescript
interface HeroProps {
  // ... existentes ...
  imageSrc?: string;           // Mantido para compatibilidade
  images?: Array<{             // NOVO - para carrossel
    src: string;
    alt: string;
  }>;
}
```

---

## Implementacao Detalhada

### 1. Stack de Imagens (Desktop)

```text
Container (relative)
├── Imagem 3 (z-10) → rotate(-6deg), scale(0.85), translate
├── Imagem 2 (z-20) → rotate(4deg), scale(0.92), translate  
├── Imagem 1 (z-30) → rotate(-3deg), scale(1) ← ATIVA
├── Decoracoes coloridas (blobs)
└── Indicadores (opcional)
```

### 2. Autoplay Logic

```typescript
useEffect(() => {
  const timer = setInterval(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, 4000);
  return () => clearInterval(timer);
}, []);
```

### 3. Animacao de Troca

Quando activeIndex muda:
- Imagem atual: fade-out + scale down + rotate para posicao de fundo
- Nova imagem ativa: fade-in + scale up + rotate para frente
- Demais: reposicionam suavemente

---

## Estilos e Efeitos

### Cards das Imagens

```css
.hero-image-card {
  @apply rounded-3xl overflow-hidden shadow-2xl;
  @apply border-4 border-white/50;
  @apply backdrop-blur-sm;
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.hero-image-card:hover {
  @apply scale-105;
}
```

### Decoracoes de Fundo (Mantidas)

- Blob amarelo inferior esquerdo
- Blob azul superior direito  
- Blob verde pequeno lateral

### Indicadores (Opcional)

```text
  ● ○ ○   ← Dots indicando imagem ativa
```

---

## Mobile Considerations

1. **Stack menor**: Escala reduzida para caber na tela
2. **Rotacao sutil**: Menos angulo para nao parecer "torto"
3. **Autoplay mantido**: Mesmo comportamento
4. **Aspect ratio**: 4:5 em mobile, 4:3 em desktop

---

## Arquivos a Criar/Modificar

| Arquivo | Acao | Descricao |
|---------|------|-----------|
| `src/components/shared/HeroCarousel.tsx` | **CRIAR** | Novo componente de carrossel flutuante |
| `src/components/shared/Hero.tsx` | Modificar | Integrar HeroCarousel no variant="home" |
| `src/pages/Index.tsx` | Modificar | Passar array de 3 imagens |

---

## Codigo do HeroCarousel (Resumo)

```typescript
export function HeroCarousel({ images, autoPlayInterval = 4000 }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [autoPlayInterval, images.length]);

  return (
    <div className="relative w-full h-full">
      {images.map((image, index) => {
        const position = getPosition(index, activeIndex, images.length);
        return (
          <motion.div
            key={index}
            animate={{
              ...position,
              y: [0, -8, 0], // Float
            }}
            className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl"
          >
            <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
          </motion.div>
        );
      })}
      
      {/* Decoracoes coloridas */}
      <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-3xl bg-brand-yellow/40" />
      <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-brand-blue/30" />
    </div>
  );
}
```

---

## Resultado Esperado

**Antes**: Uma imagem estatica ou placeholder

**Depois**: 
- 3 imagens empilhadas com efeito de "cartas"
- Rotacao automatica suave (4s cada)
- Flutuacao continua (breathing effect)
- Bordas arredondadas + sombras premium
- Decoracoes coloridas da marca
- Transicoes elegantes entre imagens

---

## Performance

- Uso de `will-change: transform` para GPU acceleration
- Lazy loading nas imagens 2 e 3
- Imagem 1 com `loading="eager"` (LCP)
- Animacoes via transform (nao layout properties)
- `prefers-reduced-motion` respeitado

---

## Criterios de Aceite

- [ ] 3 imagens em stack flutuante no Hero
- [ ] Autoplay a cada 4 segundos
- [ ] Animacao de flutuacao continua
- [ ] Transicoes suaves entre imagens
- [ ] Funciona em mobile (stack menor)
- [ ] Decoracoes coloridas mantidas
- [ ] Performance suave (60fps)
- [ ] Compativel com reduced-motion
