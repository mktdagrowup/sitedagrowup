
# Plano: Adicionar Vermelho na Tipografia

## Contexto
O vermelho é uma das cores principais do logo da Grow Up (uma das mãos é vermelha), mas atualmente essa cor **não está sendo utilizada em nenhum título** do site. As outras três cores da marca (azul, verde e amarelo) já estão aplicadas nos headings, mas o vermelho está ausente, diminuindo a energia visual e a conexão com a identidade da marca.

## Estratégia de Aplicação
Adicionar `text-brand-red` em palavras-chave estratégicas que transmitam:
- **Energia e ação**: palavras que indicam movimento, crescimento, transformação
- **Destaque principal**: palavras importantes que merecem chamar atenção
- **Equilíbrio visual**: distribuir o vermelho de forma harmoniosa pelo site

---

## Alterações por Página

### 1. Homepage (`src/pages/Index.tsx`)

| Seção | Título Atual | Nova Versão |
|-------|--------------|-------------|
| Hero | `<span className="text-brand-blue">futuro</span>` | Manter |
| Ciclos | `Educação <span className="text-brand-blue">bilíngue</span> para <span className="text-brand-green">cada fase</span>` | `Educação <span className="text-brand-blue">bilíngue</span> para <span className="text-brand-red">cada fase</span>` |
| Diferenciais | `Por que famílias <span className="text-brand-green">escolhem</span> a <span className="text-brand-blue">Grow Up</span>` | `Por que famílias <span className="text-brand-red">escolhem</span> a <span className="text-brand-blue">Grow Up</span>` |
| Depoimentos | `O que dizem as <span className="text-brand-yellow">famílias</span> Grow Up` | Manter amarelo |

### 2. Berçário (`src/pages/Bercario.tsx`)

| Seção | Título Atual | Nova Versão |
|-------|--------------|-------------|
| Proposta | `O melhor <span className="text-brand-green">começo</span>` | `O melhor <span className="text-brand-red">começo</span>` |
| Rotina | `Um dia no <span className="text-brand-green">Berçário</span>` | Manter verde (identidade do ciclo) |

### 3. Educação Infantil (`src/pages/EducacaoInfantil.tsx`)

| Seção | Título Atual | Nova Versão |
|-------|--------------|-------------|
| Proposta | `A <span className="text-brand-blue">base</span> que define o <span className="text-brand-green">futuro</span>` | `A <span className="text-brand-red">base</span> que define o <span className="text-brand-green">futuro</span>` |

### 4. Fundamental (`src/pages/Fundamental.tsx`)

| Seção | Título Atual | Nova Versão |
|-------|--------------|-------------|
| Proposta | `<span className="text-brand-yellow">Excelência</span> acadêmica em <span className="text-brand-blue">dois idiomas</span>` | `<span className="text-brand-red">Excelência</span> acadêmica em <span className="text-brand-blue">dois idiomas</span>` |

### 5. Metodologia (`src/pages/Metodologia.tsx`)

| Seção | Título Atual | Nova Versão |
|-------|--------------|-------------|
| Como funciona | `Como funciona na prática?` | `Como funciona na <span className="text-brand-red">prática</span>?` |

### 6. Componente SectionSplit (`src/components/shared/SectionSplit.tsx`)

A seção de metodologia na home usa:
- `Bilíngue <span className="text-brand-yellow">imersivo</span>: seu filho <span className="text-brand-green">vive</span> o inglês`

Nova versão:
- `Bilíngue <span className="text-brand-yellow">imersivo</span>: seu filho <span className="text-brand-red">vive</span> o inglês`

---

## Resumo da Distribuição de Cores nos Títulos

| Cor | Palavras-chave |
|-----|----------------|
| **Azul** | bilíngue, futuro, Grow Up, dois idiomas |
| **Verde** | fase, fluência, Berçário (ciclo), futuro, base |
| **Amarelo** | famílias, integral, imersivo, Educação Infantil |
| **Vermelho (NOVO)** | começo, escolhem, vive, excelência, prática, base |

---

## Arquivos a Modificar

1. `src/pages/Index.tsx` - 2 alterações
2. `src/pages/Bercario.tsx` - 1 alteração
3. `src/pages/EducacaoInfantil.tsx` - 1 alteração
4. `src/pages/Fundamental.tsx` - 1 alteração
5. `src/pages/Metodologia.tsx` - 1 alteração

---

## Resultado Esperado

- O vermelho aparece de forma equilibrada em todas as páginas principais
- A identidade visual fica mais fiel ao logo com as 4 cores presentes
- O site ganha mais "vida" e energia com o vermelho estrategicamente posicionado
- O contraste visual aumenta, tornando os títulos mais dinâmicos
