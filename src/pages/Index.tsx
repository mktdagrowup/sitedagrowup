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
import { CTASection } from '@/components/shared/CTASection';
import { WaveDivider } from '@/components/shared/WaveDivider';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Globe, Users, Shield, BookOpen, Heart, Sparkles } from 'lucide-react';

// Imagens do Berçário
import bercarioMotor from '@/assets/escola/bercario-motor.jpg';
import bercarioPiscina from '@/assets/escola/bercario-piscina-bolinhas.jpg';
import bercarioPintura from '@/assets/escola/bercario-pintura-grupo.jpg';

// Imagens da Educação Infantil
import infantilLego from '@/assets/escola/infantil-lego.jpg';
import infantilArte from '@/assets/escola/infantil-arte.jpg';
import infantilAreia from '@/assets/escola/infantil-areia.jpg';
import infantilAmigas from '@/assets/escola/infantil-amigas.jpg';

// Imagens do Fundamental
import fundamentalMatematica from '@/assets/escola/fundamental-matematica.jpg';
import fundamentalArtePintura from '@/assets/escola/fundamental-arte-pintura.jpg';
import fundamentalLeituraMeninos from '@/assets/escola/fundamental-leitura-meninos.jpg';

// Imagens da Estrutura
import fachadaPlayground from '@/assets/escola/fachada-playground.jpg';
import refeitorio from '@/assets/escola/refeitorio.jpg';
import playgroundCavalinhos from '@/assets/escola/playground-cavalinhos.jpg';

// Novas imagens
import bercarioBebeTapete from '@/assets/escola/bercario-bebe-tapete.jpg';
import infantilLetraGrama from '@/assets/escola/infantil-letra-grama.jpg';
import infantilPlaygroundEscorregador from '@/assets/escola/infantil-playground-escorregador.jpg';

// Imagens dos Cards de Ciclos
import bercarioSala from '@/assets/escola/bercario-sala-01.jpg';
import salaInfantil from '@/assets/escola/sala-infantil.jpg';

// Imagem da Metodologia
import metodologiaApresentacao from '@/assets/escola/metodologia-apresentacao.jpg';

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
  src: bercarioPintura,
  alt: 'Atividade de pintura com bebês'
},
// Educação Infantil
{
  src: infantilLetraGrama,
  alt: 'Crianças formando letra S na grama'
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
  src: infantilAmigas,
  alt: 'Amigas brincando juntas'
},
// Fundamental
{
  src: fundamentalMatematica,
  alt: 'Alunos do fundamental em atividade de matemática'
}, {
  src: fundamentalArtePintura,
  alt: 'Alunos em atividade de arte'
}, {
  src: fundamentalLeituraMeninos,
  alt: 'Alunos lendo no recreio'
},
// Estrutura
{
  src: fachadaPlayground,
  alt: 'Fachada da Grow Up com playground colorido'
}, {
  src: refeitorio,
  alt: 'Refeitório da escola'
}, {
  src: playgroundCavalinhos,
  alt: 'Playground com cavalinhos'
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
  title: 'Berçário',
  ageRange: '4 meses a 2 anos',
  description: 'Cuidado integral com estimulação bilíngue desde os primeiros meses. Ambiente seguro, acolhedor e preparado para o desenvolvimento do seu bebê.',
  href: '/bercario',
  variant: 'bercario' as const,
  imageSrc: bercarioPiscina
}, {
  title: 'Educação Infantil',
  ageRange: '2 a 5 anos',
  description: 'Imersão bilíngue natural através do brincar. Desenvolvimento socioemocional, motor e cognitivo com inglês presente em cada momento.',
  href: '/educacao-infantil',
  variant: 'infantil' as const,
  imageSrc: infantilLego
}, {
  title: 'Fundamental I',
  ageRange: '6 a 10 anos',
  description: 'Currículo completo BNCC + educação bilíngue de excelência. Fluência real em inglês e base sólida para o futuro acadêmico.',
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
  description: 'Máximo de 15 alunos por turma para garantir atenção individualizada e acompanhamento próximo de cada criança.'
}, {
  icon: Shield,
  title: 'Segurança Total',
  description: 'Monitoramento 24h, acesso biométrico e equipe treinada. Seu filho em ambiente protegido o tempo todo.'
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
  description: 'Música, arte, movimento e tecnologia. Formamos crianças completas, não apenas fluentes em inglês.'
}];
const faqItems = [{
  question: 'Como funciona o bilinguismo na Grow Up?',
  answer: 'Utilizamos o método de imersão natural: parte do dia acontece em português e parte em inglês, com professores fluentes em ambas as línguas. Seu filho não "estuda" inglês – ele vive experiências reais no idioma, tornando o aprendizado natural e duradouro.'
}, {
  question: 'A partir de que idade meu filho pode estudar na Grow Up?',
  answer: 'Recebemos crianças a partir de 4 meses no berçário, acompanhando toda a jornada até o 5º ano do Fundamental I. A imersão bilíngue começa desde o primeiro dia, respeitando cada fase do desenvolvimento.'
}, {
  question: 'Qual a diferença entre escola bilíngue e curso de inglês?',
  answer: 'No curso de inglês, a criança estuda o idioma como matéria isolada. Na escola bilíngue, o inglês é meio de aprendizado: seu filho aprende ciências, arte, música e vive a rotina em inglês. Isso gera fluência real e natural.'
}, {
  question: 'Vocês oferecem período integral?',
  answer: 'Sim! Oferecemos opções de meio período (manhã ou tarde) e período integral, com flexibilidade para atender a rotina de cada família. Entre em contato para conhecer os horários disponíveis.'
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
        <meta name="description" content="Escola bilíngue em Santo André com imersão em inglês do berçário ao 5º ano. Turmas reduzidas, período integral e metodologia que gera fluência real. Agende sua visita!" />
        <meta name="keywords" content="escola bilíngue Santo André, educação bilíngue, berçário bilíngue, educação infantil bilíngue, fundamental bilíngue, matrículas abertas" />
        <link rel="canonical" href="https://www.growupescola.com.br/" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Grow Up Escola Bilíngue em Santo André | Berçário ao Fundamental" />
        <meta property="og:description" content="Seu filho fluente em inglês de forma natural. Escola bilíngue com imersão, turmas reduzidas e período integral." />
        <meta property="og:url" content="https://www.growupescola.com.br/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.lovable.app/og-image.jpg" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grow Up Escola Bilíngue em Santo André" />
        <meta name="twitter:description" content="Educação bilíngue com imersão em inglês do berçário ao 5º ano. Turmas reduzidas e fluência real." />
        <meta name="twitter:image" content="https://growupescola.lovable.app/og-image.jpg" />
      </Helmet>

      {/* Hero Section */}
      <Hero variant="home" badge="Escola Bilíngue em Santo André" headline={<>
          Onde o <span className="text-brand-blue">futuro</span> do seu filho começa em{' '}
            <span className="text-brand-yellow">dois idiomas</span>
          </>} subheadline="Do berçário ao 5º ano, seu filho aprende inglês de forma natural, em um ambiente seguro, acolhedor e preparado para desenvolver todo o seu potencial." ctaText="Agendar Visita" ctaHref="/contato" secondaryCtaText="Conhecer Metodologia" secondaryCtaHref="/metodologia" images={getRandomHeroImages()} imageAlt="Imagem da escola Grow Up" />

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
              Do berçário ao Fundamental I, acompanhamos toda a jornada do seu filho com a mesma excelência e atenção individualizada.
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
      <SectionSplit badge="Nossa Metodologia" title={<>Bilíngue <span className="text-brand-yellow">imersivo</span>: seu filho <span className="text-brand-red">vive</span> o inglês</>} description="Na Grow Up, seu filho não estuda inglês como matéria. Ele vive experiências reais no idioma: brinca, aprende ciências, faz arte e interage com colegas em inglês. É assim que a fluência acontece naturalmente, sem decoreba e sem pressão. O resultado? Crianças que pensam e se expressam em dois idiomas com a mesma facilidade." ctaText="Conhecer nossa metodologia" ctaHref="/metodologia" imageSrc={metodologiaApresentacao} imageAlt="Aluna apresentando trabalho sobre René Descartes no World Maths Day" bgColor="green" showWaves />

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
            <p className="mt-4 text-muted-foreground leading-relaxed">Localizada no Jd. Santo Antônio, a Grow Up é referência em educação bilíngue na região. Atendemos famílias de Santo André e bairros próximos como Camilópolis, Campestre, Jardim Bela Vista, Parque das Nações e região. Nossa localização oferece fácil acesso e estacionamento para os pais. Nossa estrutura foi projetada para proporcionar o melhor ambiente de aprendizado bilíngue, combinando conforto, segurança e espaços que estimulam o desenvolvimento integral.</p>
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