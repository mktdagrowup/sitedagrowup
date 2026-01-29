import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { DepoimentosCarousel } from '@/components/shared/DepoimentosCarousel';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CTASection } from '@/components/shared/CTASection';
import { GaleriaPreview } from '@/components/shared/GaleriaPreview';
import { motion } from 'framer-motion';
import { Clock, Palette, Music, BookOpen } from 'lucide-react';

const rotinaInfantil = [
  { time: '[07h00]', activity: '[Acolhimento e café da manhã]' },
  { time: '[08h00]', activity: '[Circle Time / English Morning]' },
  { time: '[09h00]', activity: '[Atividades pedagógicas bilíngues]' },
  { time: '[10h30]', activity: '[Recreio / Playground]' },
  { time: '[11h00]', activity: '[Artes / Música / Movimento]' },
  { time: '[12h00]', activity: '[Almoço]' },
  { time: '[13h00]', activity: '[Repouso / Quiet Time]' },
  { time: '[14h30]', activity: '[Atividades complementares]' },
  { time: '[16h00]', activity: '[Lanche e despedida]' },
];

const diferenciaisInfantil = [
  { icon: BookOpen, title: '[Imersão 50% inglês]', description: '[Descrição placeholder sobre carga horária bilíngue]' },
  { icon: Palette, title: '[Artes e expressão]', description: '[Descrição placeholder sobre desenvolvimento criativo]' },
  { icon: Music, title: '[Musicalização]', description: '[Descrição placeholder sobre música e ritmo]' },
  { icon: Clock, title: '[Período integral]', description: '[Descrição placeholder sobre opções de horário]' },
];

export default function EducacaoInfantil() {
  return (
    <Layout>
      <Breadcrumbs items={[{ label: 'Educação Infantil' }]} />

      <Hero
        variant="ciclo"
        badge="2 a 5 anos"
        headline="[Educação Infantil Bilíngue]"
        subheadline="[Subtítulo placeholder - desenvolvimento integral, imersão natural no inglês, preparação para o fundamental]"
        ctaText="Agendar Visita"
        ctaHref="/contato"
        imageAlt="[Crianças em atividade na educação infantil]"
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
              <h2 className="heading-section">[O que oferecemos na Ed. Infantil]</h2>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 1 - placeholder sobre a proposta, aprendizado através do brincar, desenvolvimento socioemocional]
              </p>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 2 - placeholder sobre bilinguismo natural, preparação para alfabetização em duas línguas]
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
                [Imagem Educação Infantil]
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
            <h2 className="heading-section">[Um dia na Educação Infantil]</h2>
            <p className="mt-4 text-muted-foreground">
              [Subtítulo sobre a rotina - equilíbrio entre estrutura e liberdade]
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

      <GridDiferenciais
        title="[Diferenciais da Ed. Infantil]"
        items={diferenciaisInfantil}
        columns={4}
      />

      <GaleriaPreview title="[Nossa Ed. Infantil]" />

      <DepoimentosCarousel title="[Famílias da Ed. Infantil]" />

      <FAQAccordion
        title="[Dúvidas sobre a Ed. Infantil]"
        maxItems={4}
      />

      <CTASection />
    </Layout>
  );
}
