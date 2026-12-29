import type { ReactNode } from 'react';
import adaptacaoImg from '@/assets/blog/adaptacao-escolar.jpg';
import inglesImg from '@/assets/blog/portugues-e-ingles.jpg';
import escolherImg from '@/assets/blog/escolher-escola-bilingue.jpg';

export interface BlogPostData {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  ctaHeadline: string;
  ctaText: string;
  content: ReactNode;
}

export const blogPosts: BlogPostData[] = [
  {
    slug: 'adaptacao-escolar-primeiros-dias',
    title: 'Adaptação escolar: o que esperar dos primeiros dias',
    description:
      'Como funciona a adaptação escolar na educação infantil, o que é normal nos primeiros dias e como a família pode ajudar a criança a se sentir segura.',
    category: 'Adaptação',
    readingTime: '3 min de leitura',
    image: adaptacaoImg,
    imageAlt: 'Menino sorrindo com o casaco da Grow Up no brinquedo de madeira do pátio',
    ctaHeadline: 'Quer entender como seria a adaptação do seu filho?',
    ctaText: 'Agende uma visita e converse com a nossa equipe.',
    content: (
      <>
        <p>O primeiro dia de escola costuma mexer com a casa inteira. A criança encontra um lugar novo, pessoas novas e outra rotina. Os pais vão embora com o coração apertado, olhando o celular a cada cinco minutos.</p>
        <p>Se a sua família está perto desse momento, uma coisa ajuda: adaptação é um processo, não um teste. Não existe criança que "passa" ou "não passa".</p>

        <h2>Chorar na despedida é sinal de que algo está errado?</h2>
        <p>Na maioria das vezes, não. O choro é a forma que a criança pequena tem de dizer que sentiu a separação. Ela ainda está aprendendo que você vai, mas volta.</p>
        <p>Mais do que o choro na porta, vale perguntar à equipe como foi o resto do dia. Ela aceitou colo? Comeu? Brincou? Procurou alguém quando precisou? Essas respostas mostram se o vínculo está nascendo.</p>

        <h2>Quanto tempo leva?</h2>
        <p>Depende da criança. Algumas ficam à vontade em poucos dias, outras precisam de semanas. Também é comum haver recaída depois de um feriado, de uma gripe ou quando a novidade passa.</p>

        <h2>O que ajuda em casa</h2>
        <ul>
          <li><strong>Conte o que vai acontecer.</strong> Fale da escola com palavras simples: quem vai receber, o que ela vai fazer e quem vai buscar.</li>
          <li><strong>Despeça-se sempre.</strong> Sair escondido parece poupar o choro, mas pode deixar a criança mais insegura. Um abraço curto e um "eu volto depois do lanche" funcionam melhor.</li>
          <li><strong>Cumpra o combinado.</strong> Chegar na hora prometida ensina que ela pode confiar.</li>
          <li><strong>Evite somar mudanças.</strong> Se puder, deixe o desfralde ou a troca de quarto para outro momento.</li>
          <li><strong>Leve um pedacinho de casa.</strong> Um paninho ou bichinho querido pode confortar. Combine antes com a escola.</li>
        </ul>

        <h2>Como fazemos na Grow Up</h2>
        <p>No Baby, a adaptação é gradual e individual. Começa com períodos curtos, com alguém da família presente, e o tempo aumenta conforme o bebê demonstra segurança. No Kids, o princípio é o mesmo: respeitar o tempo de cada criança e conversar com a família em cada etapa.</p>
        <p>E o inglês? Ele chega junto, sem pressa, pela música, pelo gesto e pela rotina. Antes de aprender qualquer palavra nova, a criança precisa se sentir segura.</p>

        <h2>Quando conversar mais de perto</h2>
        <p>Se o sofrimento continua intenso por semanas, ou se o sono e a alimentação mudaram muito, fale com a escola e com o pediatra. Cada criança tem uma história, e ninguém precisa resolver isso sozinho.</p>
      </>
    ),
  },
  {
    slug: 'misturar-portugues-e-ingles',
    title: 'Misturar português e inglês é normal?',
    description:
      'Seu filho mistura português e inglês na mesma frase? Entenda por que isso é normal no desenvolvimento bilíngue e como ajudar em casa.',
    category: 'Inglês natural',
    readingTime: '3 min de leitura',
    image: inglesImg,
    imageAlt: 'Crianças da Grow Up rindo juntas em uma atividade de pintura com as mãos',
    ctaHeadline: 'Quer ver isso de perto?',
    ctaText: 'Agende uma visita e acompanhe um pedacinho da nossa rotina em inglês.',
    content: (
      <>
        <p>"Mamãe, quero mais <em lang="en">water</em>." Quem tem filho em escola bilíngue provavelmente já ouviu algo assim. E talvez tenha se perguntado: será que ele está confundindo tudo?</p>
        <p>A resposta curta: misturar os idiomas faz parte do caminho.</p>

        <h2>Por que a criança mistura?</h2>
        <p>Porque ela usa tudo o que tem para se comunicar. Se a palavra em inglês chegou primeiro, é ela que sai. Adultos bilíngues fazem o mesmo.</p>
        <p>Uma <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6168212" target="_blank" rel="noopener noreferrer">revisão científica sobre bilinguismo na infância</a>, das pesquisadoras Krista Byers-Heinlein e Casey Lew-Williams, não encontrou evidência de que a mistura seja sinal de confusão. Segundo o estudo, desde bebês as crianças conseguem diferenciar as duas línguas.</p>

        <h2>Dois idiomas atrasam a fala?</h2>
        <p>A mesma revisão aponta que crianças bilíngues não têm mais chance de apresentar atraso de linguagem. O que pode acontecer é conhecer menos palavras em cada idioma no começo. Quando se somam os dois, a diferença praticamente desaparece.</p>
        <p>Se você tem alguma preocupação com a fala do seu filho, vale procurar o pediatra ou um fonoaudiólogo, como em qualquer família.</p>

        <h2>Quando ele vai começar a falar inglês?</h2>
        <p>Não existe data marcada. Em geral, a criança entende bem antes de falar. Ela segue um comando, ri na hora certa da história, canta um pedaço da música. Tudo isso já é inglês acontecendo.</p>

        <h2>E se ninguém em casa fala inglês?</h2>
        <p>Não tem problema. Você não precisa virar professor. O que ajuda:</p>
        <ul>
          <li><strong>Continue falando português, e bastante.</strong> Conversar, ler e contar histórias na língua da família fortalece a linguagem como um todo.</li>
          <li><strong>Não corrija a mistura.</strong> Se ele pedir "water", responda naturalmente: "Você quer água? Aqui está."</li>
          <li><strong>Não peça demonstração.</strong> "Fala em inglês para a vovó" costuma travar.</li>
          <li><strong>Mostre curiosidade.</strong> Peça que ele ensine uma música ou o nome de um bicho.</li>
        </ul>

        <h2>Como o inglês acontece na Grow Up</h2>
        <p>Aqui o inglês não é uma aula separada. Ele está na chegada, na roda, no lanche, na arte e no parque. A criança escuta, entende pelo contexto e, no tempo dela, começa a usar.</p>
      </>
    ),
  },
  {
    slug: 'como-escolher-escola-bilingue-santo-andre',
    title: 'Como escolher uma escola bilíngue em Santo André',
    description:
      'Vai escolher uma escola bilíngue em Santo André? Veja o que perguntar na visita sobre inglês, adaptação, convivência e comunicação com a família.',
    category: 'Para as famílias',
    readingTime: '3 min de leitura',
    image: escolherImg,
    imageAlt: 'Menina da Grow Up observando com uma lupa durante uma atividade',
    ctaHeadline: 'Venha fazer essas perguntas pessoalmente',
    ctaText: 'Agende sua visita e conheça a escola, a equipe e a rotina.',
    content: (
      <>
        <p>No site, muitas escolas parecem iguais. É na visita que as diferenças aparecem. Leve estas perguntas e observe também o que ninguém conta: o tom de voz da equipe, o jeito das crianças, o que está nas paredes.</p>

        <h2>1. Em que momentos do dia o inglês acontece?</h2>
        <p>Peça exemplos concretos. Ter mais aulas de inglês é diferente de usar o inglês para brincar, fazer arte e aprender ciências. Se puder, veja uma atividade acontecendo.</p>

        <h2>2. Como o português é trabalhado?</h2>
        <p>Uma boa escola bilíngue cuida dos dois idiomas. Pergunte como funciona a alfabetização e como o currículo segue a Base Nacional Comum Curricular (BNCC).</p>

        <h2>3. Como é a adaptação?</h2>
        <p>Pergunte quanto tempo dura, se alguém da família pode ficar e quem avisa como foi o dia. Desconfie de um prazo igual para todas as crianças.</p>

        <h2>4. Quantas crianças há por turma e por educador?</h2>
        <p>O número importa, principalmente com bebês. Pergunte também o que acontece quando um educador falta.</p>

        <h2>5. Como as crianças convivem?</h2>
        <p>Observe o pátio. Pergunte como a equipe age quando duas crianças querem o mesmo brinquedo. A resposta diz muito sobre a escola.</p>

        <h2>6. Como vou saber do meu filho durante o dia?</h2>
        <p>Aplicativo, agenda, câmeras, reuniões: entenda o que existe, com que frequência e quem pode acessar. Pergunte também quem está autorizado a buscar a criança.</p>

        <h2>7. Até que ano a escola vai?</h2>
        <p>Saber até onde seu filho pode seguir ajuda a planejar. Pergunte também como é a passagem de uma etapa para outra.</p>

        <h2>As respostas da Grow Up</h2>
        <ul>
          <li><strong>Inglês:</strong> presente na rotina, do Baby ao Grade, e não só em aulas.</li>
          <li><strong>Currículo:</strong> alinhado à BNCC, com preparação para os exames Cambridge a partir do 3º ano.</li>
          <li><strong>Adaptação:</strong> gradual, no tempo de cada criança e com a família por perto.</li>
          <li><strong>Turmas:</strong> até 4 crianças por educador no Baby, até 15 alunos por turma no Kids e até 20 no Grade.</li>
          <li><strong>Comunicação:</strong> acompanhamento pela Agenda Edu e acesso às câmeras pelos pais.</li>
          <li><strong>Etapas:</strong> a partir de 1 ano e 3 meses (turma Baby 2 do berçário) até o 5º ano do Ensino Fundamental.</li>
        </ul>
        <p>Estamos na R. Japão, 1058, no Jd. Santo Antônio, em Santo André.</p>
      </>
    ),
  },
];
