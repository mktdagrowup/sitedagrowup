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
import { InteractiveTimeline } from '@/components/shared/InteractiveTimeline';

const valores = [
  { icon: Heart, title: 'Acolhimento', description: 'Cada criança é única e merece ser vista, ouvida e respeitada em seu tempo e individualidade.' },
  { icon: Target, title: 'Excelência', description: 'Buscamos o melhor em tudo que fazemos: metodologia, equipe, estrutura e resultados.' },
  { icon: Eye, title: 'Transparência', description: 'Comunicação clara e constante com as famílias. Portas sempre abertas para diálogo.' },
  { icon: Users, title: 'Parceria', description: 'Escola e família juntas pelo mesmo objetivo: o desenvolvimento pleno de cada criança.' },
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
        headline={<>Sobre a <span className="text-brand-blue">Grow Up</span></>}
        subheadline="Uma escola que nasceu do sonho de oferecer educação bilíngue de excelência, com acolhimento e respeito à infância."
        ctaText=""
      />

      {/* Manifesto / Missão */}
      <section className="py-12 lg:py-16 bg-background">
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

      <InteractiveTimeline />

      {/* Valores */}
      <GridDiferenciais
        title="Nossos valores"
        subtitle="Os princípios que guiam cada decisão e cada interação na Grow Up"
        items={valores}
        columns={4}
      />


      <CTASection 
        variant="dark"
        headline="Quer conhecer nossa equipe e estrutura?"
        subheadline="Agende uma visita e converse pessoalmente com nossa coordenação. Teremos prazer em apresentar a Grow Up para sua família."
        ctaText="Agendar Visita"
      />
    </Layout>
  );
}
