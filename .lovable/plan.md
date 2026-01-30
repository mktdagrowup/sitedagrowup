
# Plano: Ajustes de Layout e Atualizacao do Rodape

## Problemas Identificados

1. **Espaco excessivo entre Header e Hero**: O layout tem `pt-14 lg:pt-20` no main, mas o Hero inicia sem conteudo imediato
2. **Logo no Footer fora de padrao**: O logo vertical adicionado nao ficou harmonioso
3. **Espacos em branco no Footer**: Grid de 4 colunas deixando espacos vazios
4. **Links de redes sociais incorretos**: YouTube errado, falta dominio correto
5. **CNPJ placeholder**: Precisa ser atualizado para 28.078.993/0001-33

---

## Alteracoes Planejadas

### 1. Layout.tsx - Remover Espaco Extra

Reduzir o padding-top do main para que o Hero comece mais proximo do header:

| Arquivo | Alteracao |
|---------|-----------|
| `src/components/layout/Layout.tsx` | Remover `pt-14 lg:pt-20` do main (Hero ja tem seu proprio espacamento) |

---

### 2. Footer.tsx - Reestruturacao Completa

**Remocoes:**
- Remover o logo vertical (fora de padrao)
- Remover o YouTube das redes sociais

**Atualizacoes:**
- Redes sociais: `instagram.com/growupescola` e `fb.com/growupescola`
- CNPJ: `28.078.993/0001-33`

**Nova Estrutura (3 colunas no desktop):**

```text
┌────────────────────────────────────────────────────────────┐
│                       FOOTER                               │
├──────────────────┬──────────────────┬─────────────────────┤
│ CONTATO          │ NAVEGACAO        │ HORARIOS            │
│                  │                  │                     │
│ Endereco         │ Ciclos:          │ Segunda a Sexta     │
│ Telefone         │ - Bercario       │ 6h30 as 19h         │
│ Email            │ - Ed. Infantil   │                     │
│                  │ - Fundamental    │ Legal:              │
│ [IG] [FB]        │                  │ - Privacidade       │
│                  │ Institucional:   │ - Termos            │
│                  │ - Metodologia    │                     │
│                  │ - Estrutura...   │                     │
└──────────────────┴──────────────────┴─────────────────────┘
│ © 2025 Grow Up Escola Bilingue     CNPJ: 28.078...        │
└────────────────────────────────────────────────────────────┘
```

---

## Detalhes Tecnicos

### Layout.tsx (linha 17)

**Antes:**
```tsx
<main className="flex-1 pt-14 lg:pt-20 pb-24 md:pb-0">
```

**Depois:**
```tsx
<main className="flex-1 pb-24 md:pb-0">
```

*Nota: O espacamento do header fixo sera tratado pelo Hero (que ja tem padding interno)*

---

### Footer.tsx - Alteracoes

**1. Remover import e uso do logo:**
```tsx
// Remover: import logoVertical from '@/assets/logo-vertical.png';
// Remover: <Link to="/">...<img src={logoVertical} />...</Link>
```

**2. Atualizar socialLinks:**
```tsx
const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/growupescola', icon: Instagram },
  { name: 'Facebook', href: 'https://facebook.com/growupescola', icon: Facebook },
  // Remover YouTube
];
```

**3. Simplificar grid para 3 colunas:**
```tsx
<div className="grid gap-8 md:grid-cols-3">
```

**4. Primeira coluna - Contato direto (sem logo):**
```tsx
<div>
  <h3>Contato</h3>
  <div>Endereco...</div>
  <div>Telefone...</div>
  <div>Email...</div>
  <div>Redes sociais...</div>
</div>
```

**5. Segunda coluna - Ciclos + Institucional juntos:**
```tsx
<div>
  <h3>Ciclos</h3>
  <ul>...</ul>
  <h3 className="mt-6">Institucional</h3>
  <ul>...</ul>
</div>
```

**6. Terceira coluna - Horarios + Legal:**
```tsx
<div>
  <h3>Horarios</h3>
  <p>...</p>
  <h3 className="mt-6">Legal</h3>
  <ul>...</ul>
</div>
```

**7. Atualizar CNPJ no bottom bar:**
```tsx
<p>CNPJ: 28.078.993/0001-33 | Autorizacao SEE/SP</p>
```

---

## Arquivos a Modificar

| Arquivo | Alteracoes |
|---------|-----------|
| `src/components/layout/Layout.tsx` | Remover padding-top do main |
| `src/components/layout/Footer.tsx` | Remover logo, atualizar redes sociais, CNPJ, simplificar grid |

---

## Resultado Esperado

- Hero comeca imediatamente apos o header (sem gap extra)
- Footer mais limpo com 3 colunas equilibradas
- Sem logo no footer (mais clean)
- Redes sociais corretas (Instagram + Facebook)
- CNPJ oficial visivel
- Endereco, telefone e email mantidos no footer
