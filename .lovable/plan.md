

# Corrigir sobreposição do Breadcrumb com o Header

## Problema

O componente Breadcrumbs renderiza logo no topo do conteúdo da página, mas o Header é `fixed` (fixo no topo com `z-50`). Como não há margem/padding superior para compensar a altura do header fixo (56px no mobile, 80px no desktop), o breadcrumb fica por trás/sobreposto ao logo e navegação.

## Solução

Adicionar `padding-top` ao Breadcrumbs para empurrar o conteúdo para baixo do header fixo.

## Alteração

**Arquivo:** `src/components/shared/Breadcrumbs.tsx`

- Trocar a classe `py-4` por `pt-18 lg:pt-24 pb-2` no `<nav>`:
  - `pt-18` (72px) no mobile compensa os 56px do header + margem
  - `lg:pt-24` (96px) no desktop compensa os 80px do header + margem
  - `pb-2` mantém um pequeno espaço inferior

Essa abordagem e simples, nao quebra nenhuma outra pagina que use Breadcrumbs, e resolve o problema de sobreposicao em todas as paginas de ciclo (Bercario, Educacao Infantil, Fundamental).

