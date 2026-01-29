import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { DepoimentosCarousel } from '@/components/shared/DepoimentosCarousel';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CTASection } from '@/components/shared/CTASection';
import { GaleriaPreview } from '@/components/shared/GaleriaPreview';
import { motion } from 'framer-motion';
import { Clock, Heart, Sparkles, Baby } from 'lucide-react';

const rotinaBercario = [
  { time: '[07h00]', activity: '[Acolhimento e café da manhã]' },
  { time: '[08h30]', activity: '[Atividades sensoriais / English Circle Time]' },
  { time: '[10h00]', activity: '[Lanche e descanso]' },
  { time: '[11h00]', activity: '[Atividades dirigidas / Estimulação]' },
  { time: '[12h00]', activity: '[Almoço]' },
  { time: '[13h00]', activity: '[Soninho / Repouso]' },
  { time: '[15h00]', activity: '[Lanche da tarde]' },
  { time: '[16h00]', activity: '[Atividades livres / Música / Arte]' },
];

const diferenciaisBercario = [
  { icon: Baby, title: '[Proporção reduzida]', description: '[Descrição placeholder sobre quantidade de cuidadores por bebê]' },
  { icon: Heart, title: '[Acolhimento humanizado]', description: '[Descrição placeholder sobre processo de adaptação]' },
  { icon: Clock, title: '[Rotina estruturada]', description: '[Descrição placeholder sobre importância da rotina]' },
  { icon: Sparkles, title: '[Estimulação bilíngue]', description: '[Descrição placeholder sobre primeiros contatos com inglês]' },
];

export default function Bercario() {
  return (
    <Layout>
      <Breadcrumbs items={[{ label: 'Berçário' }]} />

      <Hero
        variant="ciclo"
        badge="0 a 2 anos"
        headline="[Berçário Bilíngue]"
        subheadline="[Subtítulo placeholder - cuidado integral, estimulação afetiva e cognitiva, primeiros passos do bilinguismo natural]"
        ctaText="Agendar Visita"
        ctaHref="/contato"
        imageAlt="[Bebês em ambiente acolhedor do berçário]"
      />

      {/* Proposta do Berçário */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="heading-section">[O que oferecemos no Berçário]</h2>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 1 - placeholder sobre a proposta do berçário, cuidado integral, parceria com a família]
              </p>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 2 - placeholder sobre estimulação adequada à faixa etária, desenvolvimento motor, cognitivo e emocional]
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
                [Imagem do Berçário]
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
            <h2 className="heading-section">[Um dia no Berçário]</h2>
            <p className="mt-4 text-muted-foreground">
              [Subtítulo sobre a rotina - estrutura, flexibilidade, respeito ao ritmo de cada bebê]
            </p>
          </motion.div>

          <div className="mx-auto max-w-2xl">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
              {rotinaBercario.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex gap-6 pb-8 last:pb-0"
                >
                  <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div className="flex-1 pt-1">
                    <span className="text-sm font-medium text-primary">{item.time}</span>
                    <p className="mt-1 text-foreground">{item.activity}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais do Ciclo */}
      <GridDiferenciais
        title="[Diferenciais do Berçário]"
        items={diferenciaisBercario}
        columns={4}
      />

      {/* Galeria */}
      <GaleriaPreview title="[Nosso Berçário]" />

      {/* Depoimentos Segmentados */}
      <DepoimentosCarousel title="[Famílias do Berçário]" />

      {/* FAQ Específico */}
      <FAQAccordion
        title="[Dúvidas sobre o Berçário]"
        maxItems={4}
      />

      {/* CTA */}
      <CTASection />
    </Layout>
  );
}
