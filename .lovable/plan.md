

# Correções na página Fundamental, Estrutura, Sobre e Timeline

## Alterações por arquivo

### 1. `src/pages/Fundamental.tsx`

**Grade curricular (linhas 55-60)**: Substituir os 4 cards individuais por 2 caixas: "Grade em Português" e "Grade em Inglês", listando as matérias de cada uma. Remover percentuais individuais. Reestruturar a seção para usar 2 colunas.

**FAQ - adaptação (linha 68-70)**: Alterar resposta para: aceita crianças não bilíngues apenas até o 2º ano. A partir do 3º ano, somente se já vier de contexto bilíngue.

**FAQ - certificações Cambridge (linha 72-73)**: Alterar para: a preparação acontece naturalmente desde o 1º ano pois os materiais já "conversam" com os conteúdos da prova, e intensifica-se a partir do 3º ano.

**FAQ - avaliações (linha 85)**: Trocar "trimestral" por "bimestral".

**Diferenciais (linha 48)**: Remover "internacional" de "Currículo BNCC + internacional".

### 2. `src/pages/Estrutura.tsx`

**Ambientes (linha 22)**: Card "Biblioteca Bilíngue" usa `salaAtividades` que é foto do berçário. Trocar para imagem correta (usar `bercarioSala` para o card Berçário e `salaAtividades` para Biblioteca, ou trocar os `imageSrc` entre Biblioteca e Berçário).

Analisando: Biblioteca usa `salaAtividades` (foto do berçário segundo o usuário), e Berçário usa `bercarioSala`. O usuário diz que a foto da Biblioteca é do berçário. Solução: trocar `imageSrc` - Biblioteca fica com outra imagem adequada. Como não temos uma foto específica da biblioteca, posso trocar Biblioteca para usar `infantilLeituraEstante` ou similar que mostre livros/leitura.

Card "Refeitório" usa `refeitorio` - usuário diz que a foto é de sala de aula. Trocar `imageSrc` do Refeitório para usar a imagem real do refeitório. Verificar se existe outra imagem. O arquivo `refeitorio.jpg` parece mostrar cadeiras coloridas que parecem refeitório mas o usuário diz que é sala de aula. Precisamos trocar as imagens entre os cards ou usar imagens mais adequadas.

Solução prática: trocar as imagens entre os cards afetados:
- Biblioteca: usar uma imagem de leitura (ex: `infantilLeituraEstante` ou `fundamentalLeituraMeninas`)
- Refeitório: o `refeitorio.jpg` pode estar correto mas o usuário vê como sala de aula. Precisamos importar e usar outra imagem ou aceitar que é a foto certa do refeitório. O card do Refeitório mostra cadeiras coloridas ao redor de uma mesa - pode ser que o usuário quer dizer que deveria estar no card "Salas de Aula". Trocar `imageSrc` entre Salas de Aula e Refeitório.

Vou trocar:
- Salas de Aula: usar `salaFundamental` (já é uma sala de aula com cadeiras)  
- Refeitório: usar `refeitorio` (manter, mas verificar)
- Biblioteca: trocar de `salaAtividades` para uma imagem de leitura
- Berçário: manter `bercarioSala`

Na verdade, relendo as imagens do usuário: imagem 5 mostra o card "Biblioteca Bilíngue" com uma foto que tem tapete com peixe e blocos coloridos = claramente berçário. Imagem 6 mostra "Refeitório" com cadeiras coloridas ao redor de mesa redonda = o usuário diz que é sala de aula, não refeitório.

Solução: 
- Biblioteca: trocar `salaAtividades` por imagem de leitura (importar `infantilLeituraEstante`)
- Refeitório: a foto `refeitorio.jpg` mostra cadeiras/mesa que o usuário diz ser sala de aula. Não temos outra foto de refeitório. Remover a imagem ou usar placeholder. Vou manter e adicionar nota, ou trocar as imagens entre cards.

### 3. `src/pages/Sobre.tsx` (linha 76)
Trocar "se sente segura" por "se sinta segura".

### 4. `src/data/timelineData.ts`
Adicionar novo bloco na timeline (entre Parceria Cambridge e Hoje, ou como parte do bloco "Hoje") sobre a chancela da OEBi (Organização de Escolas Bilíngues Internacionais) em 2025. Destacar que apenas 1 outra escola possui este certificado.

---

## Detalhes técnicos

### Fundamental.tsx - Grade curricular
Substituir o array `gradeAreas` e a seção de grid por 2 cards lado a lado:
- Card 1: "Grade em Português" com lista de matérias em português
- Card 2: "Grade em Inglês" com lista de matérias em inglês

### Estrutura.tsx - Imagens dos ambientes
- Importar `infantilLeituraEstante` de `@/assets/escola/infantil-leitura-estante.jpg`
- Biblioteca: `imageSrc: infantilLeituraEstante`
- Trocar imagem do Refeitório (a foto atual `refeitorio.jpg` é de sala de aula segundo o usuário)

### timelineData.ts - Novo bloco OEBi
Inserir antes do bloco "Hoje":
```
{
  icon: '🏅',
  title: 'Chancela OEBi',
  subtitle: 'Reconhecimento como escola bilíngue internacional',
  body: 'Em 2025, a Grow Up recebeu a chancela da OEBi (Organização de Escolas Bilíngues Internacionais), um selo de qualidade que atesta a excelência do nosso programa bilíngue. Somos uma das únicas duas escolas com este certificado — um reconhecimento que reforça nosso compromisso com a educação bilíngue de verdade.',
}
```

### Arquivos modificados
1. `src/pages/Fundamental.tsx` - grade curricular, FAQ, diferenciais
2. `src/pages/Estrutura.tsx` - trocar imagens dos cards Biblioteca e Refeitório
3. `src/pages/Sobre.tsx` - corrigir "se sente" para "se sinta"
4. `src/data/timelineData.ts` - adicionar bloco OEBi 2025

