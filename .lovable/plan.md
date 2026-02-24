

# Correções na Home: TrustBar e Texto do Hero

## Problemas Identificados

### 1. Texto do Hero cortado no mobile
Na linha 112 do `Hero.tsx`, a classe `line-clamp-3` limita o subtítulo a 3 linhas no mobile, cortando em "tod..." sem opção de expandir. O texto completo é: *"Do berçário ao 5º ano, seu filho aprende inglês de forma natural, em um ambiente seguro, acolhedor e preparado para desenvolver todo o seu potencial."*

### 2. Informações do TrustBar incorretas
Dados atuais do `TrustBar.tsx` vs dados reais extraídos do site:

| Card atual | Correção com base nos dados do site |
|---|---|
| `10+` Anos de experiência | Cris tem **20+** anos de experiência em educação (FounderSection) |
| `500+` Famílias atendidas | Manter (dado plausível, mencionado na timeline como "centenas de famílias") |
| `4.9` Avaliação Google | Manter (sem dados conflitantes) |
| `100%` Aprovação Cambridge | Manter (parceria Cambridge confirmada na timeline) |

---

## Alterações

### Arquivo 1: `src/components/shared/Hero.tsx` (linha 112)
- Remover `line-clamp-3` para que o texto completo apareça no mobile
- Manter `lg:line-clamp-none` não será mais necessário

**De:**
```
line-clamp-3 lg:line-clamp-none
```
**Para:**
```
(sem line-clamp)
```

### Arquivo 2: `src/components/shared/TrustBar.tsx` (linha 12)
- Alterar `number: '10+'` para `number: '20+'`
- Alterar `label: 'Anos de experiência'` para `label: 'Anos de experiência'` (manter)
- Alterar o ícone de `Calendar` para algo mais representativo se necessário, mas `Calendar` funciona

Mudança mínima: trocar `'10+'` por `'20+'` na linha 12 do array `trustItems`.

---

## Detalhes Técnicos
- **Hero.tsx linha 112**: remover classes `line-clamp-3 lg:line-clamp-none` do `<p>` do subheadline
- **TrustBar.tsx linha 12**: alterar valor de `number` de `'10+'` para `'20+'`
- Nenhuma outra página é afetada, pois o TrustBar da home usa os valores default

