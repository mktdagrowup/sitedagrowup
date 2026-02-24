
# Seção "Nossa Trajetória" -- Timeline Interativa com Accordion

## Resumo

Substituir a seção de timeline estática atual na página Sobre por uma timeline interativa com cards expansíveis (accordion), seguindo fielmente o PRD fornecido. O conteúdo completo dos 7 blocos será extraído para um arquivo de dados separado.

## O que muda para o usuário

- A seção "História / Timeline" atual (4 itens com placeholders) será substituída por 7 blocos reais com a copy completa da Grow Up
- Cada bloco aparece fechado por padrão, mostrando emoji + título + subtítulo + chevron
- Ao clicar, o card expande com animação suave revelando o texto completo
- Apenas um card aberto por vez
- O último bloco inclui um botão CTA "Agende uma visita"
- Linha vertical de timeline conectando os cards à esquerda

## Arquivos a criar/modificar

### 1. Novo arquivo: `src/data/timelineData.ts`

Array exportado com os 7 blocos contendo `icon`, `title`, `subtitle`, `body` e opcionalmente `cta_label` + `cta_link` para o último item. Facilita edição futura sem mexer em componentes.

### 2. Novo componente: `src/components/shared/InteractiveTimeline.tsx`

Componente dedicado com:
- `useState` para controlar o `activeIndex` (qual card está aberto, `null` quando todos fechados)
- Cabecalho da secao centralizado com eyebrow "Nossa Trajetória", titulo e subtitulo conforme PRD
- Linha vertical de timeline à esquerda (4px, cor primária `bg-primary`)
- Cards com:
  - Estado fechado: fundo branco, borda sutil, emoji + titulo bold 18px + subtitulo cinza 14px + ChevronDown
  - Estado aberto: fundo `bg-green-50` (equivalente a #F0FDF4), chevron rotacionado 180 graus, texto completo visível
  - Hover: shadow elevado via `shadow-card-hover`
  - Border-radius 12px, padding 20px, gap 12px
- Animação de abertura/fechamento com Framer Motion `AnimatePresence` + `motion.div` (height auto, opacity, 300ms)
- Acessibilidade: `role="button"`, `aria-expanded`, `aria-controls` nos triggers
- CTA do último bloco como botão primário (`btn-cta-primary`)
- Responsividade:
  - Mobile: cards em coluna única, timeline à esquerda, padding 16px
  - Desktop: max-width 720px centralizado

### 3. Modificar: `src/pages/Sobre.tsx`

- Remover o array `timeline` (placeholder antigo)
- Remover a seção "História / Timeline" (linhas 120-158)
- Importar e inserir `InteractiveTimeline` no mesmo local (entre Missão e Valores)

---

## Detalhes Técnicos

**Estrutura do card (JSX simplificado):**
```
<div className="relative flex gap-4 md:gap-6">
  {/* Timeline line */}
  <div className="flex flex-col items-center">
    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-xl">{emoji}</div>
    {notLast && <div className="flex-1 w-1 bg-primary/30 mt-2" />}
  </div>

  {/* Card */}
  <div onClick={toggle} role="button" aria-expanded={isOpen} className="...">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="font-display text-lg font-bold">{title}</h3>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
    </div>

    <AnimatePresence>
      {isOpen && (
        <motion.div initial/animate/exit with opacity+height>
          <p>{body}</p>
          {cta && <Link to={cta_link} className="btn-cta-primary">{cta_label}</Link>}
        </motion.div>
      )}
    </AnimatePresence>
  </div>
</div>
```

**Dependencias:** Nenhuma nova -- usa Framer Motion (ja instalado), Lucide ChevronDown, e React state.
