import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { CTASection } from '@/components/shared/CTASection';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Heart, Target, Eye, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import institucionalAluna from '@/assets/escola/institucional-aluna-sorrindo.jpg';

const valores = [
  { icon: Heart, title: 'Acolhimento', description: 'Cada criança é única e merece ser vista, ouvida e respeitada em seu tempo e individualidade.' },
  { icon: Target, title: 'Excelência', description: 'Buscamos o melhor em tudo que fazemos: metodologia, equipe, estrutura e resultados.' },
  { icon: Eye, title: 'Transparência', description: 'Comunicação clara e constante com as famílias. Portas sempre abertas para diálogo.' },
  { icon: Users, title: 'Parceria', description: 'Escola e família juntas pelo mesmo objetivo: o desenvolvimento pleno de cada criança.' },
];

const equipe = [
  { name: '[Nome da Diretora]', role: 'Diretora Geral', description: 'Pedagoga com especialização em educação bilíngue e mais de [X] anos de experiência em gestão escolar.' },
  { name: '[Nome Coord. Pedagógica]', role: 'Coordenação Pedagógica', description: 'Responsável pelo acompanhamento pedagógico e desenvolvimento curricular em português.' },
  { name: '[Nome Coord. Bilíngue]', role: 'Coordenação Bilíngue', description: 'Especialista em metodologias de imersão e responsável pela qualidade do programa em inglês.' },
  { name: '[Nome Psicóloga/Orientadora]', role: 'Orientação Educacional', description: 'Acompanhamento socioemocional dos alunos e apoio às famílias no processo de desenvolvimento.' },
];

const timeline = [
  { year: '[Ano de Fundação]', title: 'Fundação da Grow Up', description: 'Nascemos com a missão de oferecer educação bilíngue de qualidade em [Cidade].' },
  { year: '[Ano + 2]', title: 'Expansão da estrutura', description: 'Ampliação do espaço físico para atender a crescente demanda das famílias.' },
  { year: '[Ano + 4]', title: 'Parceria Cambridge', description: 'Nos tornamos centro preparatório para certificações internacionais Cambridge.' },
  { year: 'Hoje', title: '[Número] famílias confiam em nós', description: 'Consolidados como referência em educação bilíngue na região de [Cidade].' },
];

export default function Sobre() {
  return (
    <Layout>
      <Helmet>
        <title>Sobre a Grow Up | Escola Bilíngue em Santo André</title>
        <meta 
          name="description" 
          content="Conheça a história da Grow Up Escola Bilíngue, nossa missão, valores e a equipe apaixonada por educação que cuida do seu filho em Santo André." 
        />
        <meta name="keywords" content="sobre grow up escola, história escola bilíngue, equipe pedagógica, missão escola Santo André" />
        <link rel="canonical" href="https://www.growupescola.com.br/sobre" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Sobre a Grow Up | Escola Bilíngue em Santo André" />
        <meta property="og:description" content="Conheça nossa história, missão e a equipe apaixonada por educação bilíngue que cuida do seu filho." />
        <meta property="og:url" content="https://www.growupescola.com.br/sobre" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.lovable.app/og-image.jpg" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sobre a Grow Up | Escola Bilíngue em Santo André" />
        <meta name="twitter:description" content="Conheça nossa história, missão e equipe apaixonada por educação bilíngue." />
        <meta name="twitter:image" content="https://growupescola.lovable.app/og-image.jpg" />
      </Helmet>

      <Breadcrumbs items={[{ label: 'Sobre' }]} />

      <Hero
        variant="page"
        headline="Sobre a Grow Up"
        subheadline="Uma escola que nasceu do sonho de oferecer educação bilíngue de excelência, com acolhimento e respeito à infância."
      />

      {/* Manifesto / Missão */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="badge-primary">Nossa Missão</span>
              <h2 className="heading-section mt-4">Formando <span className="text-brand-blue">cidadãos globais</span> desde a infância</h2>
              <p className="mt-4 text-muted-foreground">
                A Grow Up nasceu da convicção de que toda criança merece acesso a uma educação 
                que a prepare para o mundo. Não um mundo distante, futuro – mas o mundo real, 
                conectado, que exige fluência em mais de um idioma e habilidades que vão além 
                do conteúdo acadêmico.
              </p>
              <p className="mt-4 text-muted-foreground">
                Nossa missão é oferecer educação bilíngue de excelência em um ambiente 
                acolhedor, onde cada criança se sente segura para explorar, perguntar, 
                errar e crescer. Acreditamos que bilinguismo e desenvolvimento 
                socioemocional caminham juntos.
              </p>
              <p className="mt-4 text-muted-foreground">
                Mais do que ensinar inglês, formamos pessoas curiosas, empáticas e 
                preparadas para construir seu próprio futuro – em qualquer idioma.
              </p>
              <div className="mt-8">
                <Link to="/contato" className="btn-cta-primary inline-flex items-center gap-2">
                  Venha nos conhecer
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
              <img 
                src={institucionalAluna} 
                alt="Aluna da Grow Up sorrindo com rosto pintado durante atividade escolar"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* História / Timeline */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">Nossa <span className="text-brand-green">trajetória</span></h2>
            <p className="mt-4 text-muted-foreground">
              [Tempo de escola] anos de história dedicados à educação bilíngue em [Cidade]
            </p>
          </motion.div>

          <div className="mx-auto max-w-3xl">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex gap-8 pb-12 last:pb-0"
              >
                <div className="relative flex flex-col items-center">
                  <div className="h-4 w-4 rounded-full bg-primary" />
                  {index < timeline.length - 1 && <div className="flex-1 w-px bg-border mt-2" />}
                </div>
                <div className="flex-1 -mt-1">
                  <span className="text-sm font-semibold text-primary">{item.year}</span>
                  <h3 className="mt-1 font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <GridDiferenciais
        title="Nossos valores"
        subtitle="Os princípios que guiam cada decisão e cada interação na Grow Up"
        items={valores}
        columns={4}
      />

      {/* Equipe */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">Nossa <span className="text-brand-yellow">equipe</span></h2>
            <p className="mt-4 text-muted-foreground">
              Profissionais apaixonados por educação e comprometidos com o desenvolvimento do seu filho
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {equipe.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto aspect-square w-32 overflow-hidden rounded-full bg-muted">
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground text-sm">
                    [Foto]
                  </div>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{member.name}</h3>
                <p className="text-sm font-medium text-primary">{member.role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{member.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 text-center text-muted-foreground"
          >
            Além da equipe de gestão, contamos com mais de [X] professores formados em pedagogia 
            e educação bilíngue, auxiliares de sala, nutricionista, psicóloga e equipe de apoio.
          </motion.p>
        </div>
      </section>

      <CTASection 
        variant="dark"
        headline="Quer conhecer nossa equipe e estrutura?"
        subheadline="Agende uma visita e converse pessoalmente com nossa coordenação. Teremos prazer em apresentar a Grow Up para sua família."
        ctaText="Agendar Visita"
      />
    </Layout>
  );
}
