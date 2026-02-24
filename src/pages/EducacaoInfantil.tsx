import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { DepoimentosCarousel } from '@/components/shared/DepoimentosCarousel';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CTASection } from '@/components/shared/CTASection';
import { GaleriaPreview } from '@/components/shared/GaleriaPreview';
import { WaveDivider } from '@/components/shared/WaveDivider';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Palette, Music, BookOpen, Users, Sparkles, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

// Imagens da Educação Infantil
import infantilLego from '@/assets/escola/infantil-lego.jpg';
import infantilArte from '@/assets/escola/infantil-arte.jpg';
import infantilLeituraMeninas from '@/assets/escola/infantil-leitura-meninas.jpg';
import infantilLeituraMeninos from '@/assets/escola/infantil-leitura-meninos.jpg';
import infantilAreia from '@/assets/escola/infantil-areia.jpg';
import infantilAmigas from '@/assets/escola/infantil-amigas.jpg';
import infantilArteExterna from '@/assets/escola/infantil-arte-externa.jpg';
import infantilLeituraEstante from '@/assets/escola/infantil-leitura-estante.jpg';
import infantilPinturaBalao from '@/assets/escola/infantil-pintura-balao.jpg';
import infantilPonteCordas from '@/assets/escola/infantil-ponte-cordas.jpg';
import infantilBlocosMadeira from '@/assets/escola/infantil-blocos-madeira.jpg';
import infantilLetraGrama from '@/assets/escola/infantil-letra-grama.jpg';

// Imagens para o Hero Carousel da Educação Infantil
const heroInfantilImages = [
  { src: infantilLeituraEstante, alt: 'Crianças lendo livros na estante circular' },
  { src: infantilLego, alt: 'Crianças montando LEGO em atividade criativa' },
  { src: infantilArte, alt: 'Alunos em atividade de arte na sala' },
  { src: infantilAmigas, alt: 'Amigas brincando juntas' },
];

// Galeria da Educação Infantil
const galeriaInfantil = [
  { src: infantilLeituraEstante, alt: 'Crianças lendo livros na estante circular', category: 'leitura' },
  { src: infantilLego, alt: 'Crianças montando LEGO em atividade criativa', category: 'criatividade' },
  { src: infantilPinturaBalao, alt: 'Criança com balão e tinta roxa em atividade de arte', category: 'arte' },
  { src: infantilPonteCordas, alt: 'Crianças na ponte de cordas do playground', category: 'playground' },
  { src: infantilBlocosMadeira, alt: 'Crianças com blocos de madeira e livro', category: 'projetos' },
  { src: infantilLetraGrama, alt: 'Crianças formando letra S na grama', category: 'convivência' },
];

const momentosInfantil = [
  { emoji: '🌅', title: 'Acolhimento', description: 'Recepção calorosa e café da manhã para começar o dia com energia.' },
  { emoji: '🎵', title: 'Circle Time Bilíngue', description: 'Good morning songs, calendar e interações em inglês e português.' },
  { emoji: '📚', title: 'Atividades Pedagógicas', description: 'Projetos bilíngues com leitura, escrita e raciocínio lógico.' },
  { emoji: '🎨', title: 'Arte e Expressão', description: 'Ateliê de artes, pintura, desenho e atividades criativas.' },
  { emoji: '🤸', title: 'Movimento e Playground', description: 'Brincadeiras ao ar livre, esportes e coordenação motora.' },
  { emoji: '🎶', title: 'Musicalização', description: 'Aulas de música com repertório em português e inglês.' },
  { emoji: '🍽️', title: 'Alimentação Saudável', description: 'Refeições balanceadas com cardápio elaborado por nutricionista.' },
  { emoji: '🧩', title: 'Projetos e Descobertas', description: 'Atividades complementares, LEGO, experimentos e exploração livre.' },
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
        <title>Educação Infantil Bilíngue em Santo André | Grow Up</title>
        <meta 
          name="description" 
          content="Educação Infantil bilíngue em Santo André para crianças de 2 a 5 anos. Imersão em inglês, aprendizado pelo brincar e desenvolvimento integral. Agende sua visita!" 
        />
        <meta name="keywords" content="educação infantil bilíngue Santo André, pré-escola bilíngue, maternal bilíngue, jardim bilíngue, escola infantil" />
        <link rel="canonical" href="https://www.growupescola.com.br/educacao-infantil" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Educação Infantil Bilíngue em Santo André | Grow Up" />
        <meta property="og:description" content="Pré-escola bilíngue com imersão em inglês para crianças de 2 a 5 anos. Turmas reduzidas e aprendizado pelo brincar." />
        <meta property="og:url" content="https://www.growupescola.com.br/educacao-infantil" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.lovable.app/og-image.jpg" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Educação Infantil Bilíngue em Santo André | Grow Up" />
        <meta name="twitter:description" content="Pré-escola bilíngue com imersão em inglês para crianças de 2 a 5 anos. Turmas reduzidas e desenvolvimento integral." />
        <meta name="twitter:image" content="https://growupescola.lovable.app/og-image.jpg" />
      </Helmet>

      <Breadcrumbs items={[{ label: 'Educação Infantil' }]} />

      <Hero
        variant="ciclo"
        badge="2 a 5 anos"
        headline={
          <>
            <span className="text-brand-yellow">Educação Infantil Bilíngue:</span> onde <span className="text-brand-green">aprender</span> é uma aventura
          </>
        }
        subheadline="Seu filho aprende inglês naturalmente enquanto desenvolve habilidades sociais, emocionais e cognitivas através do brincar, da arte e da descoberta."
        ctaText="Agendar Visita"
        ctaHref="/contato"
        images={heroInfantilImages}
        imageAlt="Crianças em atividade na Educação Infantil bilíngue Grow Up"
        accentColor="sky"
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
              <h2 className="heading-section">A <span className="text-brand-red">base</span> que define o <span className="text-brand-green">futuro</span></h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                A Educação Infantil é a fase mais importante para o desenvolvimento. É quando 
                se formam as bases da linguagem, da socialização, da curiosidade e do amor 
                pelo aprendizado. Na Grow Up, aproveitamos cada momento dessa fase preciosa.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Com imersão bilíngue natural, seu filho vivencia o inglês em brincadeiras, 
                projetos, músicas e na rotina do dia. Sem pressão, sem tradução forçada – 
                apenas a experiência real de viver em dois idiomas.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-yellow flex-shrink-0" />
                  <span>Currículo BNCC + metodologia bilíngue internacional</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-yellow flex-shrink-0" />
                  <span>Professores especializados em primeira infância</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-yellow flex-shrink-0" />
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
              className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-lg"
            >
              <img 
                src={infantilLego} 
                alt="Crianças montando LEGO em atividade criativa"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rotina */}
      <WaveDivider color="sky" />
      <section className="section-padding section-sky">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">Momentos da <span className="text-brand-yellow">Educação Infantil</span></h2>
            <p className="mt-4 text-muted-foreground">
              Cada momento é pensado para estimular o desenvolvimento integral, 
              com o inglês presente naturalmente ao longo do dia.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {momentosInfantil.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.03 }}
                className="rounded-2xl bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-3xl">{item.emoji}</span>
                <h3 className="mt-3 font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider color="white" />
      <GridDiferenciais
        title="Diferenciais da Educação Infantil"
        subtitle="O que faz nossa Educação Infantil bilíngue ser especial"
        items={diferenciaisInfantil}
        columns={3}
      />

      <WaveDivider color="white" />
      <GaleriaPreview title="Nossos espaços de Educação Infantil" images={galeriaInfantil} uniformGrid />

      <WaveDivider color="blue" />
      <DepoimentosCarousel title="Famílias da Educação Infantil" />

      <FAQAccordion
        title="Dúvidas sobre a Educação Infantil"
        subtitle="Perguntas frequentes de pais interessados nesta fase"
        items={faqInfantil}
        showWaves
      />

      <CTASection 
        headline="Venha conhecer nossa Educação Infantil"
        subheadline="Agende uma visita e veja como seu filho pode aprender inglês naturalmente enquanto se desenvolve de forma completa."
        ctaText="Agendar Visita"
      />
    </Layout>
  );
}
