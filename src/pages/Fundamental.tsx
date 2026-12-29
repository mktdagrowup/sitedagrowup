import { focoDaFoto } from '@/lib/focoFotos';
import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';

import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { DepoimentosCarousel } from '@/components/shared/DepoimentosCarousel';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CTASection } from '@/components/shared/CTASection';
import { GaleriaPreview } from '@/components/shared/GaleriaPreview';
import { WaveDivider } from '@/components/shared/WaveDivider';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { BookOpen, Globe, Brain, Trophy, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

// Imagens do Fundamental
import fundamentalArtePintura from '@/assets/escola/fundamental-arte-pintura.jpg';
import fundamentalLeituraMeninas from '@/assets/escola/fundamental-leitura-meninas.jpg';
import fundamentalLeituraMeninos from '@/assets/escola/fundamental-leitura-meninos.jpg';
import fundamentalAreia from '@/assets/escola/fundamental-areia.jpg';
import fundamentalAmigas from '@/assets/escola/fundamental-amigas.jpg';
import fundamentalAmigosRecreio from '@/assets/escola/fundamental-amigos-recreio.jpg';
import fundamentalProjetoLeitura from '@/assets/escola/fundamental-projeto-leitura.jpg';
import fundamentalFutsal from '@/assets/escola/fundamental-futsal.jpg';
import gradeAtividadeParque from '@/assets/escola/grade-atividade-parque.jpg';
import fundamentalMeninaPintura from '@/assets/escola/fundamental-menina-pintura.jpg';
import fundamentalAreiaAzul from '@/assets/escola/fundamental-areia-azul.jpg';
import gradeAbracoQuadra from '@/assets/escola/grade-abraco-quadra.jpg';

// Imagens para o Hero Carousel do Fundamental
const heroFundamentalImages = [
  { src: fundamentalMeninaPintura, alt: 'Menina com rosto pintado sorrindo no recreio' },
  { src: fundamentalArtePintura, alt: 'Alunos do fundamental em atividade de arte e pintura' },
  { src: fundamentalLeituraMeninos, alt: 'Alunos lendo livro juntos no pátio' },
  { src: fundamentalFutsal, alt: 'Time de futsal da escola com professor' },
];

// Galeria do Fundamental
const galeriaFundamental = [
  { src: fundamentalMeninaPintura, alt: 'Menina com rosto pintado sorrindo', category: 'recreio' },
  { src: fundamentalArtePintura, alt: 'Alunos em atividade de arte e pintura', category: 'arte' },
  { src: gradeAbracoQuadra, alt: 'Alunos do Grade abraçados na quadra da escola', category: 'convivência' },
  { src: gradeAtividadeParque, alt: 'Alunos do Grade em atividade em grupo ao ar livre', category: 'projetos' },
  { src: fundamentalAreiaAzul, alt: 'Criança brincando na areia', category: 'playground' },
  { src: fundamentalFutsal, alt: 'Time de futsal da escola', category: 'esportes' },
];

const diferenciaisFundamental = [
  { icon: Globe, title: 'Inglês em uso', description: 'Do 1º ao 5º ano, seu filho conversa, lê, escreve e apresenta projetos em inglês, no ritmo dele.' },
  { icon: BookOpen, title: 'Currículo BNCC + bilíngue', description: 'Todo o conteúdo exigido pelo MEC, integrado com metodologias de ensino bilíngue reconhecidas mundialmente.' },
  { icon: Brain, title: 'Pensamento crítico', description: 'Metodologias ativas que desenvolvem raciocínio lógico, resolução de problemas e autonomia no aprendizado.' },
  { icon: Trophy, title: 'Preparação Cambridge', description: 'Preparamos os alunos para certificações internacionais Cambridge, reconhecidas no mundo todo.' },
  { icon: Target, title: 'Acompanhamento individualizado', description: 'Relatórios detalhados, reuniões com famílias e intervenções personalizadas quando necessário.' },
  { icon: Users, title: 'Turmas de até 20 alunos', description: 'Grupos equilibrados que permitem atenção individual sem perder a riqueza da convivência social.' },
];

const gradePortugues = [
  'Língua Portuguesa',
  'Matemática (parte)',
  'História',
  'Geografia',
];

const gradeIngles = [
  'Science',
  'Math (parte)',
  'English Language Arts',
  'Social Studies',
  'Arts',
  'Physical Education',
];

const faqFundamental = [
  {
    question: 'Como funciona o bilinguismo no Grade?',
    answer: 'No Grade, intensificamos a imersão com disciplinas curriculares ministradas em inglês. Ciências, Matemática e projetos interdisciplinares acontecem parcialmente em inglês, além das aulas específicas do idioma.',
  },
  {
    question: 'Meu filho veio de outra escola (não bilíngue). Ele consegue acompanhar?',
    answer: 'Aceitamos crianças não bilíngues apenas até o 2º ano. A partir do 3º ano, somente se já vier de um contexto bilíngue. Avaliamos cada caso individualmente para garantir a melhor adaptação.',
  },
  {
    question: 'Vocês preparam para certificações de inglês?',
    answer: 'Sim. A preparação acontece naturalmente desde o 1º ano, pois nossos materiais já "conversam" com os conteúdos da prova. A partir do 3º ano, intensificamos essa preparação para os exames Cambridge (Starters, Movers, Flyers). As provas são opcionais, mas muito recomendadas.',
  },
  {
    question: 'Como é a transição para o Fundamental 2?',
    answer: 'Preparamos os alunos ao longo do 5º ano para a transição, com orientações sobre rotina, autonomia e organização. Parceiros e escolas de Fundamental 2 bilíngue recebem nossos alunos muito bem.',
  },
  {
    question: 'Qual o diferencial acadêmico da Grow Up no Grade?',
    answer: 'Além de usar o inglês para aprender, nossos alunos desenvolvem pensamento crítico, autonomia e habilidades socioemocionais. Trabalhamos projetos interdisciplinares que conectam conhecimentos de forma significativa.',
  },
  {
    question: 'Como funcionam as avaliações?',
    answer: 'Usamos avaliação contínua, com provas, projetos, trabalhos e observação diária. O boletim bimestral traz notas e relatório descritivo sobre o desenvolvimento em cada área.',
  },
];

export default function Fundamental() {
  return (
    <Layout>
      <Helmet>
        <title>Grade: Fundamental 1 Bilíngue em Santo André | Grow Up</title>
        <meta 
          name="description" 
          content="Fundamental 1 bilíngue em Santo André do 1º ao 5º ano. Disciplinas em inglês, currículo completo BNCC e preparação para certificações Cambridge. Agende sua visita!" 
        />
        <meta name="keywords" content="fundamental bilíngue Santo André, ensino fundamental bilíngue, escola bilíngue 1º ao 5º ano, Cambridge kids" />
        <link rel="canonical" href="https://www.growupescola.com.br/fundamental" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Grade: Fundamental 1 Bilíngue em Santo André | Grow Up" />
        <meta property="og:description" content="Ensino Fundamental bilíngue com currículo BNCC completo e preparação para certificações Cambridge. O inglês vira ferramenta para aprender." />
        <meta property="og:url" content="https://www.growupescola.com.br/fundamental" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.com.br/og-image.jpg" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grade: Fundamental 1 Bilíngue em Santo André | Grow Up" />
        <meta name="twitter:description" content="Ensino Fundamental bilíngue com currículo BNCC e preparação Cambridge, com disciplinas em inglês." />
        <meta name="twitter:image" content="https://growupescola.com.br/og-image.jpg" />
      </Helmet>

      

      <Hero
        variant="ciclo"
        badge="Primary · Fundamental 1 · 1º ao 5º ano"
        headline={
          <>
            <span className="text-brand-blue">Grade Bilíngue:</span> <span className="text-brand-green">conhecimento</span> que ganha o mundo
          </>
        }
        subheadline="Currículo completo alinhado à BNCC, integrado com metodologia bilíngue: o inglês vira ferramenta para pesquisar, criar e apresentar."
        ctaText="Agendar Visita"
        ctaHref="/contato?etapa=grade"
        images={heroFundamentalImages}
        imageAlt="Alunos do Grade em sala de aula bilíngue Grow Up"
        accentColor="blue"
      />

      {/* Proposta */}
      <WaveDivider color="white" />
      <section className="section-padding bg-card">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="heading-section"><span className="text-brand-red">Excelência</span> acadêmica em <span className="text-brand-blue">dois idiomas</span></h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                O Grade, nosso Fundamental 1, é a fase de consolidar conhecimentos e desenvolver autonomia. 
                Na Grow Up, seu filho domina todo o currículo brasileiro e usa 
                o inglês todos os dias – não como matéria, mas como ferramenta de aprendizado.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Nossos alunos aprendem ciências fazendo experimentos em inglês, resolvem 
                problemas matemáticos com enunciados bilíngues e desenvolvem projetos que 
                conectam conhecimentos de forma significativa.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-blue flex-shrink-0" />
                  <span>100% do currículo BNCC + imersão bilíngue</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-blue flex-shrink-0" />
                  <span>Preparação para certificações Cambridge</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-blue flex-shrink-0" />
                  <span>Metodologias ativas e projetos interdisciplinares</span>
                </li>
              </ul>
              <div className="mt-8">
                <Link to="/contato?etapa=grade" className="btn-cta-primary inline-flex items-center gap-2">
                  Conhecer o Grade
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-lg"
            >
              <img 
                src={gradeAtividadeParque} 
                alt="Alunos do Grade em atividade em grupo ao ar livre"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Grade Curricular */}
      <WaveDivider color="blue" />
      <section className="section-padding section-blue">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">Grade curricular <span className="text-brand-blue">bilíngue</span></h2>
            <p className="mt-4 text-muted-foreground">
              Todas as áreas do conhecimento da BNCC, com inglês integrado de forma natural e significativa.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border bg-card p-8 shadow-card"
            >
              <h3 className="font-display text-xl font-bold text-brand-red mb-4">📕 Grade em Português</h3>
              <ul className="space-y-3">
                {gradePortugues.map((materia) => (
                  <li key={materia} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-brand-red flex-shrink-0" />
                    <span className="text-foreground">{materia}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-3xl border bg-card p-8 shadow-card"
            >
              <h3 className="font-display text-xl font-bold text-brand-blue mb-4">📘 Grade em Inglês</h3>
              <ul className="space-y-3">
                {gradeIngles.map((materia) => (
                  <li key={materia} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-brand-blue flex-shrink-0" />
                    <span className="text-foreground">{materia}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <WaveDivider color="white" />
      <GridDiferenciais
        title="Diferenciais do Grade"
        subtitle="O que faz nosso Grade ser referência em Santo André"
        items={diferenciaisFundamental}
        columns={3}
      />

      {/* Certificações */}
      <WaveDivider color="green" />
      <section className="section-padding section-green">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-lg lg:order-2"
            >
              <img
                src={fundamentalLeituraMeninas}
                alt="Alunas do Grade estudando juntas"
                className="h-full w-full object-cover"
                style={focoDaFoto(fundamentalLeituraMeninas)}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:order-1"
            >
              <span className="badge-accent">Certificações Internacionais</span>
              <h2 className="heading-section mt-4">Preparação Cambridge</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                A partir do 3º ano, nossos alunos são preparados para as certificações 
                Cambridge Young Learners (Starters, Movers e Flyers), reconhecidas mundialmente 
                como comprovação de proficiência em inglês.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                As provas são opcionais, mas muito recomendadas. Além de validar o aprendizado, 
                participar de exames internacionais desenvolve segurança e familiaridade com 
                avaliações formais em inglês.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <WaveDivider color="white" />
      <GaleriaPreview title="Nossos espaços do Grade" images={galeriaFundamental} uniformGrid />

      <WaveDivider color="blue" />
      <DepoimentosCarousel title="Famílias do Grade" />

      <FAQAccordion
        title="Dúvidas sobre o Grade"
        subtitle="Perguntas frequentes sobre esta fase de ensino"
        items={faqFundamental}
        showWaves
      />

      <CTASection 
        variant="dark"
        headline="Conheça o nosso Grade"
        ctaHref="/contato?etapa=grade"
        subheadline="Agende uma visita e descubra como seu filho pode aprender o currículo brasileiro e usar o inglês no dia a dia."
        ctaText="Agendar Visita"
      />
    </Layout>
  );
}
