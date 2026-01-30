

# Plano: Padronizar Cores da Marca nos Títulos

## Contexto
O usuário quer que **todos os títulos** usem exclusivamente as 4 cores do logo Grow Up: vermelho, verde, azul e amarelo. Além disso, o degradê (`gradient-brand`) em "dois idiomas" deve ser removido e substituído por uma cor sólida da marca.

---

## Alterações por Arquivo

### 1. Homepage (`src/pages/Index.tsx`)

| Seção | Antes | Depois |
|-------|-------|--------|
| Hero | `<span className="gradient-brand">dois idiomas</span>` | `<span className="text-brand-yellow">dois idiomas</span>` |

O degradê será removido e substituído por amarelo, mantendo harmonia com o azul de "futuro".

---

### 2. Berçário (`src/pages/Bercario.tsx`)

| Seção | Antes | Depois |
|-------|-------|--------|
| Hero | Título ok, mas verificar consistência | Manter as cores existentes (verde, amarelo) |
| Proposta | `<span className="text-brand-red">começo</span>` e `<span className="text-brand-blue">bilíngue</span>` | Já correto |
| Rotina | `<span className="text-brand-green">Berçário</span>` | Já correto |

Nenhuma alteração necessária nesta página.

---

### 3. Educação Infantil (`src/pages/EducacaoInfantil.tsx`)

| Seção | Antes | Depois |
|-------|-------|--------|
| Proposta | `<span className="text-brand-red">base</span>` e `<span className="text-brand-green">futuro</span>` | Já correto |
| Rotina | `<span className="text-brand-yellow">Educação Infantil</span>` | Já correto |

Nenhuma alteração necessária nesta página.

---

### 4. Fundamental (`src/pages/Fundamental.tsx`)

| Seção | Antes | Depois |
|-------|-------|--------|
| Hero | Cores ok (azul, verde) | Manter |
| Proposta | `<span className="text-brand-red">Excelência</span>` e `<span className="text-brand-blue">dois idiomas</span>` | Já correto |
| Grade Curricular | `<span className="text-brand-blue">bilíngue</span>` | Já correto |

Nenhuma alteração necessária nesta página.

---

### 5. Metodologia (`src/pages/Metodologia.tsx`)

| Seção | Antes | Depois |
|-------|-------|--------|
| Bilinguismo | `O que é educação bilíngue imersiva?` (sem cor) | `O que é <span className="text-brand-blue">educação bilíngue</span> imersiva?` |
| Como funciona | `<span className="text-brand-red">prática</span>` | Já correto |
| Comparativo | `Escola bilíngue vs. Curso de inglês` (sem cor) | `Escola <span className="text-brand-green">bilíngue</span> vs. Curso de <span className="text-brand-yellow">inglês</span>` |
| Resultados | `Resultados comprovados` (sem cor) | `Resultados <span className="text-brand-red">comprovados</span>` |

---

### 6. Sobre (`src/pages/Sobre.tsx`)

| Seção | Antes | Depois |
|-------|-------|--------|
| Missão | `Formando cidadãos globais desde a infância` (sem cor) | `Formando <span className="text-brand-blue">cidadãos globais</span> desde a infância` |
| Timeline | `Nossa trajetória` (sem cor) | `Nossa <span className="text-brand-green">trajetória</span>` |
| Equipe | `Nossa equipe` (sem cor) | `Nossa <span className="text-brand-yellow">equipe</span>` |

---

### 7. Estrutura (`src/pages/Estrutura.tsx`)

| Seção | Antes | Depois |
|-------|-------|--------|
| Visão Geral | `Espaços que inspiram` (sem cor) | `<span className="text-brand-blue">Espaços</span> que inspiram` |
| Ambientes | `Nossos ambientes` (sem cor) | `Nossos <span className="text-brand-green">ambientes</span>` |
| Galeria | `Galeria de fotos` (sem cor) | `<span className="text-brand-yellow">Galeria</span> de fotos` |
| Como Chegar | `Como chegar` (sem cor) | `Como <span className="text-brand-red">chegar</span>` |

---

### 8. Contato (`src/pages/Contato.tsx`)

| Seção | Antes | Depois |
|-------|-------|--------|
| Hero | `<span className="text-brand-green">visita</span>` e `<span className="text-brand-blue">gratuita</span>` | Já correto |
| Região | `<span className="text-brand-blue">região</span>` e `<span className="text-brand-green">Santo André</span>` | Já correto |

Nenhuma alteração necessária nesta página.

---

### 9. Componentes Compartilhados

**GridDiferenciais** (recebe título via props - já colorido nas chamadas)
- Sem alteração necessária no componente

**GaleriaPreview** (recebe título via props)
- Sem alteração necessária no componente

**FAQAccordion** (título simples)
- Título é passado como string, sem necessidade de cores

**CTASection** (título simples)
- Headline é passado como string, não recebe cores

---

## Resumo de Arquivos a Modificar

| Arquivo | Alterações |
|---------|------------|
| `src/pages/Index.tsx` | 1 (remover gradient-brand) |
| `src/pages/Metodologia.tsx` | 3 (adicionar cores em 3 títulos) |
| `src/pages/Sobre.tsx` | 3 (adicionar cores em 3 títulos) |
| `src/pages/Estrutura.tsx` | 4 (adicionar cores em 4 títulos) |

**Total: 11 alterações em 4 arquivos**

---

## Distribuição Final das Cores

| Cor | Uso Principal |
|-----|---------------|
| **Azul** | bilíngue, futuro, dois idiomas, Grow Up, espaços, cidadãos globais |
| **Verde** | começo, fluência, trajetória, Santo André, ambientes, bilíngue (comparativo) |
| **Amarelo** | famílias, integral, imersivo, equipe, galeria, inglês (comparativo) |
| **Vermelho** | escolhem, vive, excelência, prática, comprovados, chegar |

---

## Resultado Esperado

- Nenhum título importante terá texto preto puro - todos usarão cores da marca
- O degradê será removido, mantendo apenas cores sólidas
- Visual mais consistente e fiel à identidade do logo Grow Up
- As 4 cores aparecerão equilibradas em todo o site

