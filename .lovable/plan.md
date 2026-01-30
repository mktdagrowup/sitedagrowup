
# Plano: Corrigir Formatação da Seção de Depoimentos

## Problema Identificado
O card de depoimento está ultrapassando os limites do container, fazendo o texto e o card serem cortados na direita. Isso acontece porque:

1. Os cards no desktop usam `min-w-[calc(50%-1rem)]` mas sem um `max-width` correspondente
2. O texto não está respeitando os limites do card
3. O container do slider não está contendo corretamente os cards

---

## Alterações Necessárias

### Arquivo: `src/components/shared/DepoimentosCarousel.tsx`

**1. Corrigir o container do slider desktop (linha 115-133)**

Adicionar `overflow-hidden` ao container pai e usar `w-full` no flex:

```tsx
<div className="relative hidden md:block overflow-hidden">
```

**2. Corrigir as dimensões dos cards (linha 128)**

Alterar de `min-w-*` para `w-*` com `flex-shrink-0`:

```tsx
className="w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] flex-shrink-0"
```

**3. Ajustar o TestimonialCard (linha 156)**

Adicionar `overflow-hidden` e `max-w-full` ao card:

```tsx
<div className="h-full rounded-3xl border bg-card p-5 md:p-6 shadow-card overflow-hidden max-w-full">
```

**4. Garantir quebra de texto correta (linha 165)**

Adicionar `overflow-hidden` e ajustar word-break:

```tsx
<p className="mt-3 md:mt-4 text-sm md:text-base text-foreground leading-relaxed break-words overflow-hidden">
```

---

## Resumo das Correções

| Local | Problema | Solução |
|-------|----------|---------|
| Container desktop | Sem overflow-hidden | Adicionar `overflow-hidden` |
| Motion.div dos cards | Usa `min-w-*` que permite expansão | Usar `w-*` fixo |
| TestimonialCard div | Card pode expandir | Adicionar `overflow-hidden max-w-full` |
| Parágrafo do texto | Texto pode vazar | Adicionar `overflow-hidden` |

---

## Resultado Esperado
- Cards de depoimento ficam contidos dentro do container
- Texto do depoimento quebra em múltiplas linhas corretamente
- Nenhum conteúdo é cortado na lateral direita
- Layout responsivo mantido para mobile e desktop
