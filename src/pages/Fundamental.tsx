import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { DepoimentosCarousel } from '@/components/shared/DepoimentosCarousel';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CTASection } from '@/components/shared/CTASection';
import { GaleriaPreview } from '@/components/shared/GaleriaPreview';
import { motion } from 'framer-motion';
import { BookOpen, Globe, Brain, Trophy } from 'lucide-react';

const diferenciaisFundamental = [
  { icon: Globe, title: '[Fluência bilíngue]', description: '[Descrição placeholder sobre resultados de fluência]' },
  { icon: BookOpen, title: '[Currículo integrado]', description: '[Descrição placeholder sobre BNCC + Cambridge]' },
  { icon: Brain, title: '[Pensamento crítico]', description: '[Descrição placeholder sobre metodologias ativas]' },
  { icon: Trophy, title: '[Certificações]', description: '[Descrição placeholder sobre Cambridge exams]' },
];

export default function Fundamental() {
  return (
    <Layout>
      <Breadcrumbs items={[{ label: 'Fundamental I' }]} />

      <Hero
        variant="ciclo"
        badge="6 a 10 anos"
        headline="[Fundamental I Bilíngue]"
        subheadline="[Subtítulo placeholder - excelência acadêmica, fluência em inglês, cidadania global]"
        ctaText="Agendar Visita"
        ctaHref="/contato"
        imageAlt="[Alunos do fundamental em sala de aula]"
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
              <h2 className="heading-section">[O que oferecemos no Fundamental I]</h2>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 1 - placeholder sobre o fundamental bilíngue, integração BNCC com currículo internacional]
              </p>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 2 - placeholder sobre preparação para certificações Cambridge, desenvolvimento de competências]
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <span>[Benefício 1 - placeholder]</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <span>[Benefício 2 - placeholder]</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <span>[Benefício 3 - placeholder]</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted"
            >
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                [Imagem Fundamental I]
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Áreas de Conhecimento */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">[Grade Curricular]</h2>
            <p className="mt-4 text-muted-foreground">
              [Subtítulo sobre o currículo - integração entre português e inglês em todas as áreas]
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {['[Linguagens]', '[Matemática]', '[Ciências]', '[Humanas]'].map((area, index) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-xl border bg-card p-6 text-center"
              >
                <h3 className="font-display text-lg font-semibold">{area}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  [Descrição placeholder sobre a área]
                </p>
                <p className="mt-4 text-sm font-medium text-primary">
                  [X]% em inglês
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <GridDiferenciais
        title="[Diferenciais do Fundamental I]"
        items={diferenciaisFundamental}
        columns={4}
      />

      <GaleriaPreview title="[Nosso Fundamental I]" />

      <DepoimentosCarousel title="[Famílias do Fundamental]" />

      <FAQAccordion
        title="[Dúvidas sobre o Fundamental I]"
        maxItems={4}
      />

      <CTASection />
    </Layout>
  );
}
