
# Plano: Adicionar Imagens da Escola ao Site

## Analise das Imagens Recebidas

| Arquivo | Conteudo | Uso Recomendado |
|---------|----------|-----------------|
| `IMG_20240127_082507122.jpg` | Bercario - bercinhos coloridos, equipamentos sensoriais | Pagina Bercario, Hero carrossel |
| `IMG_20240127_082517020.jpg` | Bercario - angulo diferente dos bercinhos | Galeria Bercario |
| `IMG_20240127_082530777.jpg` | Bercario - janelas coloridas, mobiliario sensorial | Pagina Bercario (secao principal) |
| `IMG_20240127_082959572.jpg` | Sala atividades - tapetes, almofadas coloridas | Hero carrossel, Galeria |
| `IMG_20240127_085223426.jpg` | Refeitorio - cadeiras coloridas, arte nas paredes | Pagina Estrutura, Galeria |
| `IMG_20240127_085602586.jpg` | Sala Ed. Infantil - mesas grupais, cores vibrantes | Pagina Ed. Infantil, CardCiclo |
| `IMG_20240127_085923904.jpg` | Sala Fundamental - carteiras, lousa, TV | Pagina Fundamental, CardCiclo |
| `IMG_20240127_085951717.jpg` | Sala Fundamental - espelho, carteiras coloridas | Galeria Fundamental |
| `IMG_20240127_090050038_HDR.jpg` | Fachada externa - playground, escorregadores | Hero carrossel, Estrutura |

---

## Estrutura de Arquivos

Salvar em `src/assets/escola/` para organizacao por contexto:

```text
src/assets/escola/
├── bercario-sala-01.jpg
├── bercario-sala-02.jpg  
├── bercario-sensorial.jpg
├── sala-atividades.jpg
├── refeitorio.jpg
├── sala-infantil.jpg
├── sala-fundamental-01.jpg
├── sala-fundamental-02.jpg
└── fachada-playground.jpg
```

---

## Locais de Aplicacao

### 1. Hero da Home (Index.tsx)

**3 melhores imagens para o carrossel empilhado:**
- `fachada-playground.jpg` - Fachada colorida com playground (impacto visual)
- `bercario-sensorial.jpg` - Janelas coloridas do bercario (cores vibrantes)
- `sala-atividades.jpg` - Sala com tapetes ludicos (ambiente acolhedor)

```tsx
images={[
  { src: fachadaPlayground, alt: 'Fachada da Grow Up com playground colorido' },
  { src: bercarioSensorial, alt: 'Sala do bercario com janelas ludicas' },
  { src: salaAtividades, alt: 'Sala de atividades com ambiente acolhedor' },
]}
```

### 2. Cards de Ciclos (Index.tsx)

Cada CardCiclo recebera uma imagem representativa:
- **Bercario**: `bercario-sala-01.jpg`
- **Ed. Infantil**: `sala-infantil.jpg`
- **Fundamental**: `sala-fundamental-01.jpg`

### 3. Pagina Bercario (Bercario.tsx)

- **Hero ciclo**: `bercario-sensorial.jpg` (janelas coloridas)
- **Secao "O melhor comeco"**: `bercario-sala-01.jpg`
- **Galeria**: `bercario-sala-02.jpg`, `bercario-sensorial.jpg`

### 4. Pagina Estrutura (Estrutura.tsx)

- **Visao geral**: `fachada-playground.jpg`
- **Cards ambientes**: Distribuir entre salas, refeitorio, playground
- **Galeria filtrada**: Todas as imagens disponiveis

### 5. Componente GaleriaPreview

Atualizar `defaultImages` com as novas fotos para exibicao em todas as paginas.

---

## Alteracoes por Arquivo

### Novos arquivos (copiar imagens)

```
user-uploads://IMG_20240127_082507122.jpg -> src/assets/escola/bercario-sala-01.jpg
user-uploads://IMG_20240127_082517020.jpg -> src/assets/escola/bercario-sala-02.jpg
user-uploads://IMG_20240127_082530777.jpg -> src/assets/escola/bercario-sensorial.jpg
user-uploads://IMG_20240127_082959572.jpg -> src/assets/escola/sala-atividades.jpg
user-uploads://IMG_20240127_085223426.jpg -> src/assets/escola/refeitorio.jpg
user-uploads://IMG_20240127_085602586.jpg -> src/assets/escola/sala-infantil.jpg
user-uploads://IMG_20240127_085923904.jpg -> src/assets/escola/sala-fundamental-01.jpg
user-uploads://IMG_20240127_085951717.jpg -> src/assets/escola/sala-fundamental-02.jpg
user-uploads://IMG_20240127_090050038_HDR.jpg -> src/assets/escola/fachada-playground.jpg
```

### Index.tsx

1. Importar as 3 imagens do Hero
2. Importar as 3 imagens dos CardCiclo
3. Atualizar o array `images` do Hero
4. Adicionar `imageSrc` a cada item de `ciclos`

### Bercario.tsx

1. Importar 2 imagens do bercario
2. Adicionar `imageSrc` ao Hero (variante ciclo)
3. Substituir placeholder da secao "O melhor comeco"

### Estrutura.tsx

1. Importar `fachada-playground.jpg`
2. Adicionar a imagem na secao "Visao Geral"

### GaleriaPreview.tsx

1. Importar todas as imagens
2. Atualizar `defaultImages` com as fotos reais

---

## Ordem de Implementacao

1. Copiar todas as 9 imagens para `src/assets/escola/`
2. Atualizar `Index.tsx` (Hero + CardCiclos)
3. Atualizar `Bercario.tsx` (Hero + secao)
4. Atualizar `Estrutura.tsx` (visao geral)
5. Atualizar `GaleriaPreview.tsx` (galeria global)

---

## Observacao sobre Imagem Duplicada

`IMG_20240127_082530777.jpg` e `IMG_20240127_082530777_1.jpg` sao a mesma foto.
Usarei apenas uma versao para evitar duplicacao.

---

## Resultado Visual Esperado

### Hero Home
Carrossel com 3 fotos empilhadas rotacionando:
- Fachada colorida com playground (primeiro plano)
- Sala do bercario com janelas ludicas
- Sala de atividades acolhedora

### Cards de Ciclos
Cada card tera uma foto real da area correspondente, substituindo os placeholders "[Imagem Bercario]".

### Galerias
Grid de fotos reais da escola em todas as paginas que usam GaleriaPreview.
