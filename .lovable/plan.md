
# Plano: Aplicar mudancas do Bercario na Educacao Infantil

Duas alteracoes principais, seguindo o mesmo padrao do Bercario:

## 1. Substituir rotina cronologica por cards de momentos

Trocar o array `rotinaInfantil` (com horarios) por um array `momentosInfantil` com emoji, titulo e descricao:

| Emoji | Titulo | Descricao |
|-------|--------|-----------|
| 🌅 | Acolhimento | Recepcao calorosa e cafe da manha para comecar o dia com energia. |
| 🎵 | Circle Time Bilingue | Good morning songs, calendar e interacoes em ingles e portugues. |
| 📚 | Atividades Pedagogicas | Projetos bilingues com leitura, escrita e raciocinio logico. |
| 🎨 | Arte e Expressao | Atelie de artes, pintura, desenho e atividades criativas. |
| 🤸 | Movimento e Playground | Brincadeiras ao ar livre, esportes e coordenacao motora. |
| 🎶 | Musicalizacao | Aulas de musica com repertorio em portugues e ingles. |
| 🍽️ | Alimentacao Saudavel | Refeicoes balanceadas com cardapio elaborado por nutricionista. |
| 🧩 | Projetos e Descobertas | Atividades complementares, LEGO, experimentos e exploracao livre. |

A secao visual sera alterada de timeline vertical para um grid de cards (`grid-cols-2 lg:grid-cols-4`) com hover, igual ao Bercario.

## 2. Galeria com grid uniforme

Adicionar a prop `uniformGrid` ao componente `GaleriaPreview` na linha 254, para que todas as imagens tenham o mesmo tamanho (sem a primeira imagem maior).

## Secao Tecnica

- Arquivo modificado: `src/pages/EducacaoInfantil.tsx`
- Remover import do `Clock` (nao sera mais necessario na secao de rotina; ainda usado nos diferenciais via `diferenciaisInfantil`)
- Substituir array `rotinaInfantil` por `momentosInfantil`
- Substituir o bloco JSX da timeline (linhas 219-241) por grid de cards
- Atualizar texto descritivo da secao para remover referencia a "rotina"
- Adicionar `uniformGrid` na chamada do `GaleriaPreview` (linha 254)
