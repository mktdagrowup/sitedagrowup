
# Plano: Distribuir Novas Fotos pelo Site

## Analise das Imagens

| Imagem | Conteudo | Faixa Etaria | Destino |
|--------|----------|------------|---------|
| PHOTO-11-25-27 | Bebe sorrindo no tapete verde | Bercario (0-1 ano) | Bercario: hero carousel + galeria |
| IMG-WA0105 | Criancas pequenas brincando sentadas no chao | Bercario (1-2 anos) | Bercario: galeria |
| PHOTO-11-26-13 | Crianca com balao e tinta roxa | Infantil (2-3 anos) | Ed. Infantil: galeria (arte) |
| IMG-WA0022 | 3 criancas lendo livros na estante circular | Infantil (3-5 anos) | Ed. Infantil: hero carousel + galeria |
| IMG-WA0039 | 2 criancas na ponte de cordas | Infantil (3-5 anos) | Ed. Infantil: galeria (playground) |
| IMG-WA0053 | Criancas com blocos de madeira e livro | Infantil (3-5 anos) | Ed. Infantil: galeria (projetos) |
| IMG-WA0068 | 4 criancas formando letra S na grama | Infantil (3-5 anos) | Home: hero carousel pool + Ed. Infantil galeria |
| IMG-WA0059 | Criancas brincando no playground | Infantil (4-5 anos) | Home: galeria de estrutura |
| PHOTO-11-27-47 | Menina de azul com rosto pintado, sorrindo | Fundamental | Fundamental: hero carousel + galeria |
| IMG-WA0098 | Crianca de azul brincando na areia | Fundamental | Fundamental: galeria |

---

## Alteracoes por Arquivo

### 1. Copiar imagens para `src/assets/escola/`

Salvar as 10 imagens com nomes descritivos:

| Arquivo original | Nome no projeto |
|-----------------|----------------|
| PHOTO-11-25-27 | `bercario-bebe-tapete.jpg` |
| IMG-WA0105 | `bercario-brincadeira-chao.jpg` |
| PHOTO-11-26-13 | `infantil-pintura-balao.jpg` |
| IMG-WA0022 | `infantil-leitura-estante.jpg` |
| IMG-WA0039 | `infantil-ponte-cordas.jpg` |
| IMG-WA0053 | `infantil-blocos-madeira.jpg` |
| IMG-WA0068 | `infantil-letra-grama.jpg` |
| IMG-WA0059 | `infantil-playground-escorregador.jpg` |
| PHOTO-11-27-47 | `fundamental-menina-pintura.jpg` |
| IMG-WA0098 | `fundamental-areia-azul.jpg` |

### 2. Pagina Bercario (`src/pages/Bercario.tsx`)

- Adicionar `bercario-bebe-tapete.jpg` ao array `heroBercarioImages` (bebe sorrindo e a foto perfeita para hero)
- Adicionar `bercario-brincadeira-chao.jpg` e `bercario-bebe-tapete.jpg` ao array `galeriaBercario`

### 3. Pagina Educacao Infantil (`src/pages/EducacaoInfantil.tsx`)

- Adicionar `infantil-leitura-estante.jpg` ao array `heroInfantilImages` (foto linda e representativa)
- Atualizar `galeriaInfantil` incluindo:
  - `infantil-pintura-balao.jpg` (categoria: arte)
  - `infantil-leitura-estante.jpg` (categoria: leitura)
  - `infantil-ponte-cordas.jpg` (categoria: playground)
  - `infantil-blocos-madeira.jpg` (categoria: projetos)
  - `infantil-letra-grama.jpg` (categoria: convivencia)

### 4. Pagina Fundamental (`src/pages/Fundamental.tsx`)

- Adicionar `fundamental-menina-pintura.jpg` ao array `heroFundamentalImages`
- Adicionar a `galeriaFundamental`:
  - `fundamental-menina-pintura.jpg` (categoria: recreio)
  - `fundamental-areia-azul.jpg` (categoria: playground)

### 5. Pagina Home (`src/pages/Index.tsx`)

- Adicionar ao pool `allHeroImages`:
  - `infantil-letra-grama.jpg` (criancas formando S - foto divertida e unica)
  - `infantil-playground-escorregador.jpg` (criancas brincando - alegria)
  - `bercario-bebe-tapete.jpg` (bebe sorrindo)
- Atualizar a galeria default em `GaleriaPreview.tsx` com `infantil-playground-escorregador.jpg`

### 6. GaleriaPreview default (`src/components/shared/GaleriaPreview.tsx`)

- Substituir uma das imagens menos impactantes pela foto do playground com escorregador (`infantil-playground-escorregador.jpg`)

---

## Secao Tecnica

- Todas as imagens serao importadas como modulos ES6 via `import ... from '@/assets/escola/...'`
- Lazy loading (`loading="lazy"`) ja esta aplicado em todos os componentes de galeria
- As imagens serao adicionadas aos arrays existentes sem alterar a estrutura dos componentes
- Total de arquivos modificados: 5 (Index.tsx, Bercario.tsx, EducacaoInfantil.tsx, Fundamental.tsx, GaleriaPreview.tsx)
- 10 novas imagens copiadas para `src/assets/escola/`
