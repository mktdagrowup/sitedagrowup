
# Plano: Corrigir Meta Tags Open Graph para Compartilhamento em Redes Sociais

## Problema Identificado
Ao compartilhar o link do site no WhatsApp (e outras redes sociais), aparecem textos genéricos como:
- **Título**: "[Grow Up Escola Bilíngue | [Cidade]]"
- **Descrição**: "[OG description placeholder]"

Isso acontece porque o arquivo `index.html` contém placeholders nas meta tags Open Graph, Twitter Card e JSON-LD Schema em vez das informações reais da escola.

---

## Dados Reais a Utilizar

Com base nas informações já existentes no projeto (página de Contato):

| Campo | Valor |
|-------|-------|
| **Nome** | Grow Up Escola Bilíngue |
| **Cidade** | Santo André, SP |
| **Endereço** | R. Japão, 1058 – Jd. Santo Antônio |
| **Telefone** | (11) 4996-1437 |
| **WhatsApp** | (11) 93946-6440 |
| **E-mail** | contato@growupescola.com.br |
| **CEP** | 09270-300 (Jd. Santo Antônio, Santo André) |

---

## Alterações no arquivo `index.html`

### 1. Título da Página (linha 9)

**Antes:**
```html
<title>[Grow Up Escola Bilíngue | [Cidade] - Berçário, Educação Infantil e Fundamental]</title>
```

**Depois:**
```html
<title>Grow Up Escola Bilíngue em Santo André | Berçário, Educação Infantil e Fundamental</title>
```

### 2. Meta Description (linha 10)

**Antes:**
```html
<meta name="description" content="[Meta description placeholder...]" />
```

**Depois:**
```html
<meta name="description" content="Escola bilíngue em Santo André com imersão em inglês do berçário ao 5º ano. Turmas reduzidas, período integral e metodologia que gera fluência real. Agende sua visita!" />
```

### 3. Open Graph Tags (linhas 13-17)

**Antes:**
```html
<meta property="og:title" content="[Grow Up Escola Bilíngue | [Cidade]]" />
<meta property="og:description" content="[OG description placeholder]" />
<meta property="og:image" content="[URL da imagem OG - 1200x630]" />
```

**Depois:**
```html
<meta property="og:title" content="Grow Up Escola Bilíngue em Santo André | Educação Bilíngue do Berçário ao Fundamental" />
<meta property="og:description" content="Seu filho fluente em inglês de forma natural. Escola bilíngue com imersão, turmas reduzidas e período integral. Agende uma visita gratuita!" />
<meta property="og:image" content="/og-image.jpg" />
<meta property="og:url" content="https://www.growupescola.com.br/" />
```

### 4. Twitter Card (linhas 20-22)

**Antes:**
```html
<meta name="twitter:title" content="[Grow Up Escola Bilíngue]" />
<meta name="twitter:description" content="[Twitter description placeholder]" />
```

**Depois:**
```html
<meta name="twitter:title" content="Grow Up Escola Bilíngue em Santo André" />
<meta name="twitter:description" content="Educação bilíngue com imersão em inglês do berçário ao 5º ano. Turmas reduzidas e fluência real. Agende sua visita!" />
<meta name="twitter:image" content="/og-image.jpg" />
```

### 5. JSON-LD Schema (linhas 30-45)

**Antes:**
```json
{
  "name": "[Grow Up Escola Bilíngue]",
  "description": "[Descrição placeholder]",
  "telephone": "[Telefone]",
  "streetAddress": "[Endereço]",
  "addressLocality": "[Cidade]",
  "addressRegion": "[Estado]",
  "postalCode": "[CEP]"
}
```

**Depois:**
```json
{
  "name": "Grow Up Escola Bilíngue",
  "description": "Escola bilíngue em Santo André com imersão em inglês do berçário ao 5º ano. Turmas reduzidas, período integral e metodologia que gera fluência real.",
  "telephone": "+55 11 4996-1437",
  "streetAddress": "R. Japão, 1058 - Jd. Santo Antônio",
  "addressLocality": "Santo André",
  "addressRegion": "SP",
  "postalCode": "09270-300"
}
```

---

## Imagem OG (Open Graph)

Para a imagem que aparece no compartilhamento, usarei a imagem da fachada com playground (`fachada-playground.jpg`), que é visualmente atraente e representa bem a escola. A imagem será copiada para a pasta `public/` para ser acessível via URL direta.

**Arquivo**: `src/assets/escola/fachada-playground.jpg` → `public/og-image.jpg`

---

## Resumo das Alterações

| Arquivo | Tipo de Alteração |
|---------|-------------------|
| `index.html` | Substituir todos os placeholders por informações reais |
| `public/og-image.jpg` | Copiar imagem da fachada para usar no compartilhamento |

---

## Resultado Esperado

Ao compartilhar o link no WhatsApp, Facebook, LinkedIn ou Twitter, aparecerá:
- **Título**: "Grow Up Escola Bilíngue em Santo André | Educação Bilíngue do Berçário ao Fundamental"
- **Descrição**: "Seu filho fluente em inglês de forma natural. Escola bilíngue com imersão, turmas reduzidas e período integral. Agende uma visita gratuita!"
- **Imagem**: Foto da fachada colorida da escola com o playground
