import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { DepoimentosCarousel } from '@/components/shared/DepoimentosCarousel';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CTASection } from '@/components/shared/CTASection';
import { GaleriaPreview } from '@/components/shared/GaleriaPreview';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Clock, Palette, Music, BookOpen, Users, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const rotinaInfantil = [
  { time: '07h00', activity: 'Acolhimento e café da manhã' },
  { time: '08h00', activity: 'Circle Time: good morning songs e calendar' },
  { time: '08h30', activity: 'Atividades pedagógicas bilíngues' },
  { time: '10h00', activity: 'Lanche e recreio no playground' },
  { time: '10h30', activity: 'Artes, música ou movimento' },
  { time: '11h30', activity: 'Higiene e preparação para o almoço' },
  { time: '12h00', activity: 'Almoço' },
  { time: '13h00', activity: 'Quiet time / descanso' },
  { time: '14h30', activity: 'Atividades complementares e projetos' },
  { time: '16h00', activity: 'Lanche da tarde e atividades livres' },
  { time: '17h00', activity: 'Preparação e despedida' },
];

const diferenciaisInfantil = [
  { icon: BookOpen, title: 'Imersão 50% em inglês', description: 'Metade do dia acontece em inglês de forma natural: brincadeiras, arte, música e rotinas.' },
  { icon: Palette, title: 'Arte e expressão', description: 'Ateliê de artes, teatro, desenho e atividades que desenvolvem criatividade e autoexpressão.' },
  { icon: Music, title: 'Musicalização bilíngue', description: 'Aulas de música com repertório em português e inglês, desenvolvendo ritmo, linguagem e sensibilidade.' },
  { icon: Users, title: 'Turmas de até 15 alunos', description: 'Grupos pequenos para garantir atenção individualizada e acompanhamento próximo do desenvolvimento.' },
  { icon: Sparkles, title: 'Aprendizado pelo brincar', description: 'Metodologia que respeita a infância: seu filho aprende enquanto brinca, explora e descobre.' },
  { icon: Clock, title: 'Período flexível', description: 'Opções de meio período ou integral que se adaptam à rotina da sua família.' },
];

const faqInfantil = [
  {
    question: 'Como funciona a imersão bilíngue na Educação Infantil?',
    answer: 'Aproximadamente 50% do dia acontece em inglês: circle time, atividades de arte, música e parte das brincadeiras. Professores fluentes conduzem essas atividades de forma natural, sem tradução. A criança absorve o idioma vivenciando-o.',
  },
  {
    question: 'Meu filho não sabe nada de inglês. Ele vai conseguir acompanhar?',
    answer: 'Sim! A imersão é justamente para isso. Crianças nessa idade aprendem por contexto, gestos, repetição e vivência. Em poucas semanas, seu filho já começa a compreender e, gradualmente, a se expressar em inglês.',
  },
  {
    question: 'Como é feita a alfabetização em duas línguas?',
    answer: 'A alfabetização formal começa no último ano da Educação Infantil e continua no Fundamental. Trabalhamos a consciência fonológica em ambos os idiomas, respeitando o processo natural de cada criança.',
  },
  {
    question: 'Vocês seguem a BNCC?',
    answer: 'Sim! Nosso currículo é totalmente alinhado à Base Nacional Comum Curricular, integrado com a proposta bilíngue. Seu filho desenvolve todas as competências exigidas, com o diferencial da fluência em inglês.',
  },
  {
    question: 'Qual a diferença entre Infantil I, II, III e IV?',
    answer: 'Cada turma corresponde a uma faixa etária: Infantil I (2 anos), Infantil II (3 anos), Infantil III (4 anos) e Infantil IV (5 anos). As atividades e estímulos são adequados ao desenvolvimento de cada fase.',
  },
  {
    question: 'Como é a transição do Berçário para a Educação Infantil?',
    answer: 'A transição acontece de forma gradual e planejada. A criança visita a nova turma, conhece os professores e o espaço antes da mudança definitiva. A equipe acompanha de perto para garantir segurança emocional.',
  },
];

export default function EducacaoInfantil() {
  return (
    <Layout>
      <Helmet>
        <title>Educação Infantil Bilíngue em [Cidade] | Grow Up</title>
        <meta 
          name="description" 
          content="Educação Infantil bilíngue em [Cidade] para crianças de 2 a 5 anos. Imersão em inglês, aprendizado pelo brincar e desenvolvimento integral. Agende sua visita!" 
        />
        <meta name="keywords" content="educação infantil bilíngue [Cidade], pré-escola bilíngue, maternal bilíngue, jardim bilíngue, escola infantil" />
        <link rel="canonical" href="https://www.growupescola.com.br/educacao-infantil" />
      </Helmet>

      <Breadcrumbs items={[{ label: 'Educação Infantil' }]} />

      <Hero
        variant="ciclo"
        badge="2 a 5 anos"
        headline="Educação Infantil Bilíngue: onde aprender é uma aventura"
        subheadline="Seu filho aprende inglês naturalmente enquanto desenvolve habilidades sociais, emocionais e cognitivas através do brincar, da arte e da descoberta."
        ctaText="Agendar Visita"
        ctaHref="/contato"
        imageAlt="Crianças em atividade na Educação Infantil bilíngue Grow Up"
      />

      {/* Proposta */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="heading-section">A base que define o futuro</h2>
              <p className="mt-4 text-muted-foreground">
                A Educação Infantil é a fase mais importante para o desenvolvimento. É quando 
                se formam as bases da linguagem, da socialização, da curiosidade e do amor 
                pelo aprendizado. Na Grow Up, aproveitamos cada momento dessa fase preciosa.
              </p>
              <p className="mt-4 text-muted-foreground">
                Com imersão bilíngue natural, seu filho vivencia o inglês em brincadeiras, 
                projetos, músicas e na rotina do dia. Sem pressão, sem tradução forçada – 
                apenas a experiência real de viver em dois idiomas.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <span>Currículo BNCC + metodologia bilíngue internacional</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <span>Professores especializados em primeira infância</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <span>Preparação natural para alfabetização bilíngue</span>
                </li>
              </ul>
              <div className="mt-8">
                <Link to="/contato" className="btn-cta-primary inline-flex items-center gap-2">
                  Conhecer a Educação Infantil
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted"
            >
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                [Imagem: crianças em atividade na Ed. Infantil]
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rotina */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">Um dia na Educação Infantil</h2>
            <p className="mt-4 text-muted-foreground">
              Rotina equilibrada entre atividades dirigidas, brincadeiras livres e momentos de descanso. 
              O inglês está presente naturalmente ao longo do dia.
            </p>
          </motion.div>

          <div className="mx-auto max-w-2xl">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
              {rotinaInfantil.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="relative flex gap-6 pb-5 last:pb-0"
                >
                  <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div className="flex-1 pt-1">
                    <span className="text-sm font-semibold text-primary">{item.time}</span>
                    <p className="mt-1 text-foreground">{item.activity}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GridDiferenciais
        title="Diferenciais da Educação Infantil"
        subtitle="O que faz nossa Educação Infantil bilíngue ser especial"
        items={diferenciaisInfantil}
        columns={3}
      />

      <GaleriaPreview title="Nossos espaços de Educação Infantil" />

      <DepoimentosCarousel title="Famílias da Educação Infantil" />

      <FAQAccordion
        title="Dúvidas sobre a Educação Infantil"
        subtitle="Perguntas frequentes de pais interessados nesta fase"
        items={faqInfantil}
      />

      <CTASection 
        headline="Venha conhecer nossa Educação Infantil"
        subheadline="Agende uma visita e veja como seu filho pode aprender inglês naturalmente enquanto se desenvolve de forma completa."
        ctaText="Agendar Visita"
      />
    </Layout>
  );
}
