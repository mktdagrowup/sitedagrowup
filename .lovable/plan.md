

# Correções de Conteudo em Multiplas Paginas

O usuario identificou varios erros factuais no site. Abaixo estao todas as alteracoes necessarias, organizadas por arquivo.

---

## Resumo das Correacoes

| Problema | Correacao |
|---|---|
| TrustBar: "7 Anos de historia" | Trocar para **"8"** |
| Piso da escola | Trocar "piso emborrachado" para **"piso laminado"** (Bercario e Estrutura) |
| Comunicacao em tempo real (Bercario) | Nao ha comunicacao em tempo real. Fotos semanais + acesso as cameras online + resumo de atividades as sextas |
| "internacional" (Ed. Infantil bullet) | Remover "internacional" de "Curriculo BNCC + metodologia bilingue internacional" |
| "e portugues" (Circle Time - Ed. Infantil e Bercario) | Remover "e portugues" das descricoes do Circle Time |
| Imersao 80% em ingles (nao 50%) | Trocar todas as referencias de "50%" para "80%" (EducacaoInfantil, Metodologia, Fundamental grade) |
| Musicalizacao nao e bilingue | Remover "bilingue" e "em portugues e ingles" das referencias a musicalizacao |
| Trocar "Infantil" para "Kids" | Renomear o ciclo nos menus (Header, Footer) e no card da Home |
| Rotina ~80% em ingles | Atualizar textos e FAQs que mencionam proporcao de ingles |

---

## Alteracoes por Arquivo

### 1. `src/components/shared/TrustBar.tsx`
- Linha 12: `number: '7'` → `number: '8'`

### 2. `src/pages/Bercario.tsx`
- Linha 51: Circle Time descricao - remover "e portugues" → "Musicas, historias e interacoes em ingles de forma ludica."
- Linha 64: Trocar "piso emborrachado" por "piso laminado"
- Linha 66: "Comunicacao em tempo real" → "Acompanhamento semanal" com descricao: "Fotos semanais, resumo de atividades as sextas e acesso online as cameras. Voce acompanha o dia a dia do seu bebe."
- Linha 84: FAQ comunicacao - atualizar para refletir fotos semanais e resumo as sextas (nao relatorio diario)
- Linha 173: "Comunicacao diaria com fotos e relatorios" → "Fotos semanais e resumo de atividades as sextas"

### 3. `src/pages/EducacaoInfantil.tsx`
- Linha 49: Circle Time descricao - remover "e portugues" → "Good morning songs, calendar e interacoes em ingles."
- Linha 53: Musicalizacao descricao - trocar "com repertorio em portugues e ingles" por "com repertorio variado, desenvolvendo ritmo e sensibilidade"
- Linha 59: "Imersao 50% em ingles" → "Imersao 80% em ingles" e descricao atualizada
- Linha 61: "Musicalizacao bilingue" → "Musicalizacao" e remover "em portugues e ingles"
- Linha 70: FAQ - trocar "50%" por "80%" (aproximadamente 80% do dia)
- Linha 127: Hero headline - trocar "Educacao Infantil" por "Kids"
- Linha 163: Remover "internacional" do bullet "Curriculo BNCC + metodologia bilingue"
- Titulo da secao "Momentos da Educacao Infantil" → "Momentos do Kids"
- Outros titulos internos: "Diferenciais da Educacao Infantil" → "Diferenciais do Kids"
- Galeria, depoimentos, FAQ titulos: trocar "Educacao Infantil" por "Kids"

### 4. `src/pages/Metodologia.tsx`
- Linha 224: "Ingles como meio de aprendizado (50% do dia)" → "(80% do dia)"

### 5. `src/pages/Fundamental.tsx`
- Linhas 56-59: Ajustar percentuais da grade curricular para refletir ~80% de ingles na rotina geral

### 6. `src/pages/Estrutura.tsx`
- Linha 21: "piso emborrachado" → "piso laminado" no playground description
- Linha 99: "playground com piso de seguranca" → "playground e piso laminado nas salas"

### 7. `src/pages/Index.tsx`
- Linha 126-128: Card Educacao Infantil - trocar titulo para "Kids"
- Linha 143: "Imersao Bilingue Real" descricao ja esta ok (nao menciona %)
- Linha 167: FAQ sobre bilinguismo - atualizar "parte do dia" para "aproximadamente 80% do dia"

### 8. `src/components/layout/Header.tsx`
- Linha 15: `name: 'Educação Infantil'` → `name: 'Kids'`

### 9. `src/components/layout/Footer.tsx`
- Linha 8: `name: 'Educação Infantil'` → `name: 'Kids'`

### 10. `src/components/shared/GridDiferenciais.tsx`
- Linha 31: Descricao padrao de seguranca menciona "Monitoramento 24h" - manter pois cameras gravam continuamente e pais tem acesso online

---

## Nota sobre SEO
Os meta tags e URLs (`/educacao-infantil`) permanecem inalterados para nao quebrar indexacao existente. A mudanca de "Infantil" para "Kids" e apenas visual/navegacao.

