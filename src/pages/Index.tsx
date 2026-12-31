import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { TrustBar } from '@/components/shared/TrustBar';
import { CardCiclo } from '@/components/shared/CardCiclo';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { SectionSplit } from '@/components/shared/SectionSplit';
import { DepoimentosCarousel } from '@/components/shared/DepoimentosCarousel';
import { FounderSection } from '@/components/shared/FounderSection';
import { GaleriaPreview } from '@/components/shared/GaleriaPreview';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { perguntaMatricula, perguntaValores } from '@/components/shared/RespostasMatricula';
import { CTASection } from '@/components/shared/CTASection';
import { WaveDivider } from '@/components/shared/WaveDivider';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Globe, Users, Shield, BookOpen, Heart, Sparkles } from 'lucide-react';

// Imagens do Berçário
import bercarioMotor from '@/assets/escola/bercario-motor.jpg';
import bercarioPiscina from '@/assets/escola/bercario-piscina-bolinhas.jpg';
import bercarioDesenho from '@/assets/escola/bercario-bebe-desenho.jpg';

// Imagens da Educação Infantil
import infantilLego from '@/assets/escola/infantil-lego.jpg';
import infantilArte from '@/assets/escola/infantil-arte.jpg';
import infantilAreia from '@/assets/escola/infantil-areia.jpg';
import kidsAmigosAbracados from '@/assets/escola/kids-amigos-abracados.jpg';

// Imagens do Fundamental
import gradeTurmaPonte from '@/assets/escola/grade-turma-ponte.jpg';
import fundamentalArtePintura from '@/assets/escola/fundamental-arte-pintura.jpg';
import fundamentalLeituraMeninos from '@/assets/escola/fundamental-leitura-meninos.jpg';

// Imagens da Estrutura
import jardimLeitura from '@/assets/escola/jardim-leitura.jpg';
import refeitorio from '@/assets/escola/refeitorio.jpg';
import criancaBrinquedo from '@/assets/escola/crianca-brinquedo.jpg';

// Novas imagens
import bercarioBebeTapete from '@/assets/escola/bercario-bebe-tapete.jpg';
import kidsPonteTrio from '@/assets/escola/kids-ponte-trio.jpg';
import infantilPlaygroundEscorregador from '@/assets/escola/infantil-playground-escorregador.jpg';

// Imagens dos Cards de Ciclos
import bercarioSala from '@/assets/escola/bercario-sala-01.jpg';
import salaInfantil from '@/assets/escola/sala-infantil.jpg';

// Imagem da Metodologia
import kidsLupasJardim from '@/assets/escola/kids-lupas-jardim.jpg';

// Pool de todas as imagens para o Hero Carousel (randomizado)
const allHeroImages = [
// Berçário
{
  src: bercarioBebeTapete,
  alt: 'Bebê sorrindo no tapete verde do berçário'
}, {
  src: bercarioMotor,
  alt: 'Bebê em atividade de coordenação motora no berçário'
}, {
  src: bercarioPiscina,
  alt: 'Bebês brincando na piscina de bolinhas'
}, {
  src: bercarioDesenho,
  alt: 'Bebê desenhando com canetinha no pátio'
},
// Educação Infantil
{
  src: kidsPonteTrio,
  alt: 'Três amigas na ponte de cordas do playground'
}, {
  src: infantilPlaygroundEscorregador,
  alt: 'Crianças brincando no playground'
}, {
  src: infantilLego,
  alt: 'Crianças montando LEGO em atividade criativa'
}, {
  src: infantilArte,
  alt: 'Alunos em atividade de arte na sala'
}, {
  src: kidsAmigosAbracados,
  alt: 'Amigos do Kids abraçados no pátio'
},
// Fundamental
{
  src: gradeTurmaPonte,
  alt: 'Turma do Grade na ponte de cordas do playground'
}, {
  src: fundamentalArtePintura,
  alt: 'Alunos em atividade de arte'
}, {
  src: fundamentalLeituraMeninos,
  alt: 'Alunos lendo no recreio'
},
// Estrutura
{
  src: jardimLeitura,
  alt: 'Roda de leitura com as crianças no jardim da escola'
}, {
  src: refeitorio,
  alt: 'Refeitório da escola'
}, {
  src: criancaBrinquedo,
  alt: 'Criança rindo no brinquedo do playground'
}];

// Função para embaralhar array (Fisher-Yates)
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Pega 3 imagens aleatórias para o carrossel
const getRandomHeroImages = () => shuffleArray(allHeroImages).slice(0, 3);
const ciclos = [{
  title: 'Baby',
  ageRange: 'Berçário · 1 ano e 3 meses a 2 anos',
  description: 'Turma Baby 2, para crianças de 1 ano e 3 meses a 2 anos. Cuidado integral com estimulação bilíngue em um ambiente seguro e acolhedor.',
  href: '/bercario',
  variant: 'bercario' as const,
  imageSrc: bercarioPiscina
}, {
  title: 'Kids',
  ageRange: 'Educação Infantil · 2 a 5 anos',
  description: 'Imersão bilíngue natural através do brincar. Desenvolvimento socioemocional, motor e cognitivo com inglês presente em cada momento.',
  href: '/educacao-infantil',
  variant: 'infantil' as const,
  imageSrc: infantilLego
}, {
  title: 'Grade',
  ageRange: 'Primary · Fundamental 1 · 1º ao 5º ano',
  description: 'Currículo completo BNCC + educação bilíngue. O inglês vira ferramenta para pesquisar, criar e apresentar.',
  href: '/fundamental',
  variant: 'fundamental' as const,
  imageSrc: fundamentalArtePintura
}];
const diferenciais = [{
  icon: Globe,
  title: 'Imersão Bilíngue Real',
  description: 'Inglês presente em todas as atividades do dia, não apenas em "aulas de inglês". Seu filho vive o idioma naturalmente.'
}, {
  icon: Users,
  title: 'Turmas Reduzidas',
  description: 'Até 15 alunos por turma no Kids e até 20 no Grade, com acompanhamento próximo de cada criança.'
}, {
  icon: Shield,
  title: 'Segurança Total',
  description: 'Acesso biométrico, equipe treinada e câmeras que os pais acessam ao vivo.'
}, {
  icon: BookOpen,
  title: 'Currículo Integrado',
  description: 'BNCC + metodologias internacionais. O melhor da educação brasileira com padrões globais de ensino bilíngue.'
}, {
  icon: Heart,
  title: 'Acolhimento Humanizado',
  description: 'Adaptação gradual, comunicação constante com as famílias e respeito ao tempo de cada criança.'
}, {
  icon: Sparkles,
  title: 'Desenvolvimento Integral',
  description: 'Música, arte, movimento e tecnologia. O desenvolvimento vai muito além do inglês.'
}];
const faqItems = [perguntaValores, perguntaMatricula, {
  question: 'Como funciona o bilinguismo na Grow Up?',
  answer: 'Utilizamos o método de imersão natural: aproximadamente 80% do dia acontece em inglês, com professores fluentes. Seu filho não "estuda" inglês – ele vive experiências reais no idioma, tornando o aprendizado natural e duradouro.'
}, {
  question: 'A partir de que idade meu filho pode estudar na Grow Up?',
  answer: 'Recebemos crianças a partir de 1 ano e 3 meses, na turma Baby 2 do berçário, e acompanhamos toda a jornada até o 5º ano do Grade (Fundamental 1). A turma depende da data de nascimento. A imersão bilíngue começa desde o primeiro dia, respeitando cada fase do desenvolvimento.'
}, {
  question: 'Meu filho precisa saber inglês para entrar?',
  answer: 'No Baby e no Kids, não. O inglês chega aos poucos, com a rotina, a música e a brincadeira. No Grade, recebemos crianças sem experiência bilíngue até o 2º ano. A partir do 3º, é preciso já vir de um contexto bilíngue, e avaliamos cada caso.'
}, {
  question: 'E se ele misturar português e inglês?',
  answer: 'Misturar as duas línguas é comum nessa fase e faz parte do aprendizado. Ninguém é corrigido a cada palavra: a criança escuta, entende pelo gesto e pela rotina e fala quando se sente pronta. Se houver qualquer dúvida sobre a fala, vale conversar com o pediatra ou o fonoaudiólogo.'
}, {
  question: 'Os pais podem acompanhar pelas câmeras?',
  answer: 'Sim. Na Grow Up, os pais acessam as câmeras da escola ao vivo.'
}, {
  question: 'Qual a diferença entre escola bilíngue e curso de inglês?',
  answer: 'No curso, o inglês tem hora marcada. Na escola bilíngue, ele faz parte do dia: a criança brinca, cria e aprende usando o idioma. Primeiro ela entende; depois, no seu tempo, começa a falar.'
}, {
  question: 'Vocês oferecem período integral?',
  answer: 'Sim! Oferecemos opções de meio período (manhã ou tarde) e período integral, das 7h às 19h. A escola fica aberta das 6h30 às 19h, de segunda a sexta.'
}, {
  question: 'Como funciona o processo de adaptação?',
  answer: 'Cada criança tem seu tempo, e respeitamos isso. O processo é gradual, com aumento progressivo do período na escola, sempre com comunicação próxima com a família. Nossa equipe pedagógica acompanha de perto cada etapa.'
}, {
  question: 'Como é a alimentação na escola?',
  answer: 'Oferecemos alimentação balanceada com cardápio elaborado por nutricionista. Atendemos restrições alimentares e alergias com cuidado especial. Todas as refeições são preparadas na nossa cozinha própria.'
}, {
  question: 'Qual a formação dos professores?',
  answer: 'Todos os nossos educadores são graduados em pedagogia ou áreas específicas, com formação complementar em educação bilíngue. A equipe passa por capacitação contínua para manter a excelência.'
}, {
  question: 'Como faço para agendar uma visita?',
  answer: 'Você pode agendar pelo formulário aqui no site, pelo nosso WhatsApp ou por telefone. As visitas acontecem de segunda a sexta-feira, em horários que se encaixam na sua rotina. Venha conhecer nossa estrutura!'
}];
const Index = () => {
  return <Layout>
      <Helmet>
        <title>Grow Up Escola Bilíngue em Santo André | Berçário ao Fundamental</title>
        <meta name="description" content="Escola bilíngue em Santo André, do Baby 2 ao 5º ano. Inglês na rotina, turmas reduzidas e período integral. Matrículas 2027 abertas. Agende uma visita." />
        <meta name="keywords" content="escola bilíngue Santo André, educação bilíngue, berçário bilíngue, educação infantil bilíngue, fundamental bilíngue, matrículas abertas" />
        <link rel="canonical" href="https://www.growupescola.com.br/" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Grow Up Escola Bilíngue em Santo André | Berçário ao Fundamental" />
        <meta property="og:description" content="O inglês faz parte da roda, do lanche, do parque e dos projetos. Turmas reduzidas e período integral." />
        <meta property="og:url" content="https://www.growupescola.com.br/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.com.br/og-image.jpg" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grow Up Escola Bilíngue em Santo André" />
        <meta name="twitter:description" content="Escola bilíngue do Baby 2 ao 5º ano, com inglês na rotina e turmas reduzidas." />
        <meta name="twitter:image" content="https://growupescola.com.br/og-image.jpg" />
      </Helmet>

      {/* Hero Section */}
      <Hero variant="home" badge="Escola Bilíngue em Santo André" headline={<>
          Onde o <span className="text-brand-blue">futuro</span> do seu filho começa em{' '}
            <span className="text-brand-yellow">dois idiomas</span>
          </>} subheadline="Aqui, o inglês faz parte da roda, do lanche, do parque e dos projetos. Do Baby 2 ao 5º ano do Grade, cada criança aprende no seu tempo." ctaText="Agendar Visita" ctaHref="/contato" secondaryCtaText="Conhecer Metodologia" secondaryCtaHref="/metodologia" images={getRandomHeroImages()} imageAlt="Imagem da escola Grow Up" />

      {/* Trust Bar */}
      <TrustBar />

      {/* Wave + Ciclos Section */}
      <WaveDivider color="sky" />
      <section className="section-padding section-sky">
        <div className="container-custom">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5
        }} className="mx-auto max-w-2xl text-center mb-8 md:mb-12">
            <h2 className="heading-section">
              Educação <span className="text-brand-blue">bilíngue</span> para <span className="text-brand-red">cada fase</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Do Baby ao Grade, acompanhamos toda a jornada do seu filho com a mesma excelência e atenção individualizada.
            </p>
          </motion.div>

          {/* Mobile: Horizontal scroll carousel, Desktop: Grid */}
          <div className="flex gap-4 overflow-x-auto snap-x-mandatory hide-scrollbar pb-4 -mx-4 px-4 md:grid md:grid-cols-3 md:overflow-visible md:mx-0 md:px-0 md:pb-0">
            {ciclos.map((ciclo, index) => <div key={ciclo.title} className="snap-center shrink-0 w-[85%] sm:w-[75%] md:w-auto">
                <CardCiclo {...ciclo} index={index} />
              </div>)}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <WaveDivider color="white" />
      <GridDiferenciais title={<>Por que famílias <span className="text-brand-red">escolhem</span> a <span className="text-brand-blue">Grow Up</span></>} subtitle="Mais que uma escola bilíngue: um lugar onde seu filho cresce feliz, seguro e preparado para o mundo." items={diferenciais} />

      {/* Metodologia Split Section */}
      <SectionSplit badge="Nossa Metodologia" title={<>Bilíngue <span className="text-brand-yellow">imersivo</span>: seu filho <span className="text-brand-red">vive</span> o inglês</>} description="Na Grow Up, seu filho não estuda inglês como matéria. Ele vive experiências reais no idioma: brinca, aprende ciências, faz arte e interage com colegas em inglês. Primeiro a criança entende; depois, no seu tempo, começa a falar. Sem decoreba e sem pressão." ctaText="Conhecer nossa metodologia" ctaHref="/metodologia" imageSrc={kidsLupasJardim} imageAlt="Crianças do Kids explorando o jardim com lupas" bgColor="green" showWaves />

      {/* Depoimentos */}
      <WaveDivider color="blue" />
      <DepoimentosCarousel title={<>O que dizem as <span className="text-brand-yellow">famílias</span> Grow Up</>} />

      {/* Nossa Visão - Fundadora */}
      <FounderSection />

      {/* Galeria Preview */}
      <WaveDivider color="white" />
      <GaleriaPreview title={<>Conheça nossos <span className="text-brand-blue">espaços</span></>} uniformGrid />

      {/* Escola Bilíngue em [Cidade] - SEO Local */}
      <WaveDivider color="yellow" />
      <section className="section-padding section-yellow">
        <div className="container-custom">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5
        }} className="mx-auto max-w-3xl text-center">
            <h2 className="heading-section">Escola <span className="text-brand-blue">bilíngue</span> em <span className="text-brand-green">Santo André</span></h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">Localizada no Jardim Santo Antônio, a Grow Up é referência em educação bilíngue na região. Atendemos famílias de Santo André e bairros próximos como Camilópolis, Campestre, Jardim Bela Vista, Parque das Nações e região. Nossa localização oferece fácil acesso e estacionamento para os pais. Nossa estrutura foi projetada para proporcionar o melhor ambiente de aprendizado bilíngue, combinando conforto, segurança e espaços que estimulam o desenvolvimento integral.</p>
            <div className="mt-8">
              <a href="/contato" className="btn-cta-primary inline-flex items-center gap-2">
                Agendar visita presencial
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Home */}
      <FAQAccordion title="Dúvidas frequentes" subtitle="Respondemos as principais perguntas das famílias que nos procuram" items={faqItems} showWaves />

      {/* CTA Final */}
      <CTASection variant="dark" headline="Pronto para conhecer a Grow Up?" subheadline="Agende uma visita e veja de perto como transformamos o aprendizado do seu filho. Nossa equipe está pronta para receber sua família." ctaText="Agendar Visita Gratuita" />
    </Layout>;
};
export default Index;