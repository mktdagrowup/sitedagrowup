import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { TrustBar } from '@/components/shared/TrustBar';
import { CardCiclo } from '@/components/shared/CardCiclo';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { SectionSplit } from '@/components/shared/SectionSplit';
import { DepoimentosCarousel } from '@/components/shared/DepoimentosCarousel';
import { GaleriaPreview } from '@/components/shared/GaleriaPreview';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CTASection } from '@/components/shared/CTASection';
import { motion } from 'framer-motion';

const ciclos = [
  {
    title: 'Berçário',
    ageRange: '0 a 2 anos',
    description: '[Descrição placeholder - cuidado integral, estimulação sensorial, primeiros passos do bilinguismo]',
    href: '/bercario',
  },
  {
    title: 'Educação Infantil',
    ageRange: '2 a 5 anos',
    description: '[Descrição placeholder - imersão bilíngue, desenvolvimento socioemocional, preparação para alfabetização]',
    href: '/educacao-infantil',
  },
  {
    title: 'Fundamental I',
    ageRange: '6 a 10 anos',
    description: '[Descrição placeholder - currículo bilíngue completo, fluência em inglês, pensamento crítico]',
    href: '/fundamental',
  },
];

const Index = () => {
  return (
    <Layout>
      {/* SEO Meta Placeholders - implementar via helmet ou similar */}
      {/* <title>[Grow Up Escola Bilíngue | [Cidade] - Berçário, Educação Infantil e Fundamental]</title> */}
      {/* <meta name="description" content="[Meta description placeholder - escola bilíngue em [cidade], metodologia imersiva, berçário ao fundamental]" /> */}

      {/* Hero Section */}
      <Hero
        variant="home"
        badge="[Escola Bilíngue em [Cidade]]"
        headline="[Headline Principal - Foco no benefício para os pais/crianças]"
        subheadline="[Subheadline - Proposta de valor clara sobre educação bilíngue, acolhimento e desenvolvimento]"
        ctaText="Agendar Visita"
        ctaHref="/contato"
        secondaryCtaText="Conhecer Metodologia"
        secondaryCtaHref="/metodologia"
        imageAlt="[Crianças em ambiente escolar bilíngue]"
      />

      {/* Trust Bar */}
      <TrustBar />

      {/* Ciclos Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">[Educação para cada fase]</h2>
            <p className="mt-4 text-muted-foreground">
              [Subtítulo sobre os ciclos - do berçário ao fundamental, acompanhamos toda a jornada]
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {ciclos.map((ciclo, index) => (
              <CardCiclo key={ciclo.title} {...ciclo} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <GridDiferenciais
        title="[Por que escolher a Grow Up?]"
        subtitle="[Subtítulo sobre diferenciais - proposta de valor da escola]"
      />

      {/* Metodologia Split Section */}
      <SectionSplit
        badge="Metodologia"
        title="[Bilíngue Imersivo desde o berçário]"
        description="[Descrição placeholder sobre a metodologia de imersão bilíngue, como funciona no dia a dia, resultados esperados. 2-3 parágrafos curtos.]"
        ctaText="Conheça nossa metodologia"
        ctaHref="/metodologia"
        imageAlt="[Professora ensinando em inglês]"
      />

      {/* Depoimentos */}
      <DepoimentosCarousel />

      {/* Galeria Preview */}
      <GaleriaPreview />

      {/* FAQ Home */}
      <FAQAccordion
        title="[Dúvidas Frequentes]"
        subtitle="[Respondemos as principais dúvidas das famílias]"
        maxItems={4}
      />

      {/* CTA Final */}
      <CTASection variant="dark" />
    </Layout>
  );
};

export default Index;
