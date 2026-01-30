
# Plano: Correção do Layout Hero, Espaçamento e Imagem do Fundamental

## Problemas Identificados

1. **Carrossel do Hero sobreposição incorreta** - As imagens empilhadas estão se sobrepondo de forma desordenada nas páginas de ciclos
2. **Espaçamento excessivo entre seções** - O site tem aparência amadora com muito espaço vertical entre os blocos
3. **Card do Fundamental I mostra sala vazia** - Precisa mostrar alunos em atividade

---

## Solução

### 1. Correção do Carrossel Hero (Ciclos)

**Problema:** O container do carrossel não tem altura definida corretamente e as imagens absolutas não respeitam os limites.

**Correções em `HeroCarousel.tsx`:**
- Adicionar `overflow-hidden` no container principal para evitar que imagens vazem
- Reduzir a rotação e deslocamento das imagens empilhadas para um efeito mais sutil
- Garantir que o container pai tenha dimensões bem definidas

**Correções em `Hero.tsx` (variant ciclo):**
- Adicionar padding extra ao redor do carrossel para acomodar as imagens rotacionadas
- Envolver o carrossel em um container com overflow controlado

### 2. Redução do Espaçamento Entre Seções

**Problema:** Cada seção tem `section-padding` (até 6rem) + WaveDividers (h-12 a h-20) criando espaço excessivo.

**Correções em `index.css`:**
- Reduzir `section-padding` de `clamp(2rem, 6vw, 6rem)` para `clamp(1.5rem, 4vw, 4rem)`
- Reduzir altura dos WaveDividers

**Correções em `WaveDivider.tsx`:**
- Diminuir altura de `h-12 md:h-16 lg:h-20` para `h-8 md:h-10 lg:h-12`

### 3. Imagem do Card Fundamental I

**Correção em `Index.tsx`:**
- Trocar `salaFundamental` por `fundamentalArtePintura` ou `fundamentalLeituraMeninos` (alunos em atividade)
- Atualizar também o pool de imagens do Hero para usar fotos com estudantes

---

## Detalhes Tecnico

### Arquivo: `src/components/shared/HeroCarousel.tsx`

```text
Mudancas:
- Linha 12-26: Reduzir valores de rotacao, x, y para efeito mais sutil
  - Desktop: rotate de 5/-6 para 3/-4, x de 25/-20 para 15/-12, y de -15/20 para -10/15
  - Mobile: rotate de 3/-4 para 2/-3, x de 12/-10 para 8/-6, y de -8/12 para -5/8
- Linha 62: Adicionar padding interno e overflow-hidden
```

### Arquivo: `src/components/shared/Hero.tsx`

```text
Mudancas:
- Linha 217-235 (variant ciclo): Adicionar container com overflow-hidden e padding para acomodar rotacao
```

### Arquivo: `src/components/shared/WaveDivider.tsx`

```text
Mudancas:
- Linha 67: Reduzir altura de "h-12 md:h-16 lg:h-20" para "h-6 md:h-8 lg:h-10"
```

### Arquivo: `src/index.css`

```text
Mudancas:
- Linha 85: Reduzir --section-padding de 6rem para 4rem
- Linha 188-191: Reduzir section-padding de clamp(2rem, 6vw) para clamp(1.25rem, 4vw, 3rem)
```

### Arquivo: `src/pages/Index.tsx`

```text
Mudancas:
- Linha 29: Importar fundamentalArtePintura em vez de salaFundamental
- Linha 96: Usar fundamentalArtePintura como imageSrc do card Fundamental I
- Linha 52-53: Atualizar pool do Hero com imagens de alunos do Fundamental
```

---

## Resultado Esperado

1. **Carrossel:** Imagens empilhadas com efeito elegante sem vazamento ou sobreposicao excessiva
2. **Espacamento:** Site mais compacto e profissional, sem "buracos" visuais entre secoes
3. **Card Fundamental:** Mostra foto de alunos em atividade, transmitindo vida e dinamismo
