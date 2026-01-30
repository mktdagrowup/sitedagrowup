
# Plano: Aplicação dos Logos da Grow Up

## Objetivo
Substituir os logos placeholder (círculo "G" + texto) pelos logos oficiais da escola em todos os pontos de contato visual do site.

---

## Logos Recebidos

| Arquivo | Tipo | Uso Recomendado |
|---------|------|-----------------|
| `IMG_8076.png` | Horizontal completo | Header (desktop) |
| `IMG_8074.png` | Vertical/Quadrado | Footer, Drawer, OG image |

---

## Locais de Aplicação

### 1. Header Desktop
- **Arquivo:** `IMG_8076.png`
- **Altura:** 40-44px
- **Comportamento:** Link para home, hover com scale sutil

### 2. Header Mobile
- **Arquivo:** `IMG_8076.png` (menor)
- **Altura:** 32-36px
- **Mesmo logo horizontal, proporcionalmente reduzido**

### 3. Footer
- **Arquivo:** `IMG_8074.png`
- **Altura:** 80-100px
- **Exibido na coluna da marca (substituindo o placeholder atual)**

### 4. Mobile Drawer
- **Arquivo:** `IMG_8074.png` ou recorte do icone
- **Altura:** 48px
- **No cabecalho do drawer em vez de "Menu"**

### 5. Favicon e PWA
- **Criar:** Recorte do simbolo (maos coloridas)
- **Tamanhos:** 16x16, 32x32, 180x180, 192x192, 512x512
- **Substituir** o favicon atual

---

## Estrutura de Arquivos

Os logos serao salvos em `src/assets/` para melhor bundling:

```text
src/assets/
├── logo-horizontal.png   (IMG_8076.png - para Header)
├── logo-vertical.png     (IMG_8074.png - para Footer/Drawer)
└── logo-icon.png         (Recorte futuro - para favicon)
```

---

## Alteracoes por Arquivo

### `src/components/layout/Header.tsx`

**Antes (linhas 76-83):**
```tsx
<Link to="/" className="flex items-center gap-2 group">
  <div className="flex h-9 w-9 lg:h-10 lg:w-10 items-center justify-center rounded-full bg-primary">
    <span className="font-display text-base lg:text-lg font-bold text-primary-foreground">G</span>
  </div>
  <span className="font-display text-lg lg:text-xl font-bold text-foreground">
    Grow Up
  </span>
</Link>
```

**Depois:**
```tsx
<Link to="/" className="group">
  <img 
    src={logoHorizontal}
    alt="Grow Up Bilingual School"
    className="h-8 lg:h-10 w-auto transition-transform group-hover:scale-105"
  />
</Link>
```

---

### `src/components/layout/Footer.tsx`

**Antes (linhas 40-47):**
```tsx
<Link to="/" className="flex items-center gap-2 group">
  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
    <span className="font-display text-lg font-bold text-primary-foreground">G</span>
  </div>
  <span className="font-display text-xl font-bold text-foreground">
    Grow Up
  </span>
</Link>
```

**Depois:**
```tsx
<Link to="/" className="block group">
  <img 
    src={logoVertical}
    alt="Grow Up Bilingual School"
    className="h-20 w-auto transition-transform group-hover:scale-105"
  />
</Link>
```

---

### `src/components/layout/Header.tsx` (Drawer Mobile)

**Antes (linha 192):**
```tsx
<span className="font-display text-lg font-bold">Menu</span>
```

**Depois:**
```tsx
<img 
  src={logoHorizontal}
  alt="Grow Up"
  className="h-7 w-auto"
/>
```

---

## Resultado Visual Esperado

### Header Desktop
```text
┌────────────────────────────────────────────────────────┐
│ [Bilingual School 🖐️ grow up]   Nav...   [Agendar]    │
└────────────────────────────────────────────────────────┘
```

### Header Mobile
```text
┌──────────────────────────┐
│ [BS 🖐️ grow up]      ☰  │
└──────────────────────────┘
```

### Footer
```text
┌─────────────────────────────────────────┐
│   Bilingual School                      │
│       🖐️🖐️                             │
│    grow up                              │
│                                         │
│   Descricao...                          │
└─────────────────────────────────────────┘
```

---

## Ordem de Implementacao

1. Copiar `IMG_8076.png` para `src/assets/logo-horizontal.png`
2. Copiar `IMG_8074.png` para `src/assets/logo-vertical.png`
3. Atualizar `Header.tsx` com import do logo horizontal
4. Atualizar `Footer.tsx` com import do logo vertical
5. Atualizar drawer mobile no Header

---

## Observacoes

- Os logos tem fundo transparente, funcionarao bem sobre qualquer cor
- O logo horizontal e ideal para header pois mantem boa legibilidade em altura reduzida
- O logo vertical funciona melhor no footer onde ha mais espaco vertical
- Futuramente podemos criar versoes para favicon (so o icone das maos)
