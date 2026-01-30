
# Plano: Criar Seção "Nossa Visão" na Homepage

## Objetivo
Adicionar uma nova seção na homepage que apresente a visão, missão e valores da escola, junto com um bloco de destaque da mantenedora Cristiane Alves com sua foto e depoimento.

---

## Estrutura da Seção

A seção será dividida em duas partes:

### Parte 1: Visão, Missão e Valores
Cards com ícones apresentando:
- **Missão**: Oferecer educação bilíngue acolhedora que permite às crianças viverem a infância enquanto desenvolvem o desejo real de aprender
- **Visão**: Ser referência em educação bilíngue humanizada na região do ABC, formando cidadãos globais desde a infância
- **Valores**: Acolhimento, Excelência, Parceria com as famílias, Respeito à individualidade

### Parte 2: Bloco da Mantenedora
Layout split com:
- Foto da Cristiane Alves (à esquerda)
- Depoimento pessoal formatado como citação (à direita)
- Nome, cargo e assinatura pessoal

---

## Posição na Homepage

A seção será inserida entre a seção de **Depoimentos** e a **Galeria Preview**, criando um fluxo natural:
1. Depoimentos das famílias
2. Nova seção "Nossa Visão" com a fundadora
3. Galeria da estrutura

---

## Detalhes Tecnicos

### Arquivo: Foto da mantenedora
```
Copiar: user-uploads://Cristiane-Grow-Up_1.webp
Para: src/assets/escola/cristiane-mantenedora.webp
```

### Arquivo: `src/pages/Index.tsx`

**Importar a foto:**
```typescript
import cristianeMantenedora from '@/assets/escola/cristiane-mantenedora.webp';
```

**Adicionar nova seção após DepoimentosCarousel (aproximadamente linha 265):**

Estrutura da seção:
1. WaveDivider de transição
2. Container com background suave (section-green ou section-sky)
3. Grid com 2 partes:
   - Esquerda: Foto da Cristiane em formato retrato
   - Direita: Texto do depoimento estilizado como citação

**Copy da seção:**

Título: "Uma escola idealizada por uma mãe educadora"

Subtítulo/Badge: "Nossa Visão"

Conteúdo do depoimento:
```
"Sou a Cris, mãe do Gabriel e do Guilherme! Especialista em educação bilíngue, 
atuo na área da educação há mais de 20 anos.

Ao me tornar mãe, decidi tornar meu sonho real: proporcionar uma educação acolhedora 
aos meus filhos, que permitisse que fossem crianças, mas que desenvolvessem o desejo 
real de aprender. E assim nasceu a Grow Up!

A Grow Up é uma escola acolhedora, com uma proposta pedagógica diferenciada que 
permite que nossas crianças vivam a infância da melhor forma possível. Uma escola 
que entende a importância de olhar para cada criança como seres em desenvolvimento, 
ofertando oportunidades de aprendizados significativas e engajadoras.

Deixo meu convite para nos conhecer e se encantar com nosso espaço, nossa equipe 
e nossa proposta. Será um prazer recebê-los!"
```

Assinatura:
- Nome: Cristiane Alves
- Cargo: Mantenedora e Fundadora

---

## Design Visual

- Foto da Cristiane em formato retrato com bordas arredondadas e sombra suave
- Citação com aspas estilizadas (usando pseudo-elementos ou ícone de quote)
- Cores da marca (verde/azul) nos destaques
- Background suave diferenciado (section-sky para contraste)
- Animações de entrada com framer-motion (fade-in e slide)

---

## Resultado Esperado

Uma seção humanizada que:
1. Apresenta a visão e propósito da escola de forma pessoal
2. Conecta emocionalmente com os pais através da história da fundadora
3. Transmite credibilidade (20 anos de experiência, mãe de alunos)
4. Convida para uma visita presencial
