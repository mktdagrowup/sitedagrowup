import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { CTASection } from '@/components/shared/CTASection';
import { motion } from 'framer-motion';
import { Globe, Brain, Heart, Sparkles, BookOpen, Users } from 'lucide-react';

const pilares = [
  { icon: Globe, title: '[Imersão Natural]', description: '[Descrição placeholder sobre como funciona a imersão bilíngue no dia a dia]' },
  { icon: Brain, title: '[Aprendizado Ativo]', description: '[Descrição placeholder sobre metodologias ativas e protagonismo do aluno]' },
  { icon: Heart, title: '[Desenvolvimento Socioemocional]', description: '[Descrição placeholder sobre competências socioemocionais]' },
  { icon: Sparkles, title: '[Criatividade]', description: '[Descrição placeholder sobre estímulo à criatividade e inovação]' },
  { icon: BookOpen, title: '[Base Acadêmica Sólida]', description: '[Descrição placeholder sobre excelência acadêmica]' },
  { icon: Users, title: '[Parceria com Famílias]', description: '[Descrição placeholder sobre comunicação e colaboração]' },
];

export default function Metodologia() {
  return (
    <Layout>
      <Breadcrumbs items={[{ label: 'Metodologia' }]} />

      <Hero
        variant="page"
        headline="[Metodologia Bilíngue Imersiva]"
        subheadline="[Subtítulo placeholder - como funciona nossa abordagem de imersão, resultados, diferenciais]"
      />

      {/* O que é Imersão */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="badge-primary">[Bilíngue Imersivo]</span>
              <h2 className="heading-section mt-4">[O que é educação bilíngue imersiva?]</h2>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 1 - placeholder explicando o conceito de imersão, diferença para curso de inglês, naturalidade do aprendizado]
              </p>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 2 - placeholder sobre a carga horária em inglês, disciplinas ensinadas em inglês, professores nativos/fluentes]
              </p>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 3 - placeholder sobre resultados esperados, fluência, certificações]
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="aspect-video overflow-hidden rounded-2xl bg-muted"
            >
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                [Vídeo ou Imagem sobre a Metodologia]
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pilares */}
      <GridDiferenciais
        title="[Pilares da Nossa Metodologia]"
        subtitle="[Subtítulo sobre os fundamentos da abordagem pedagógica]"
        items={pilares}
        columns={3}
      />

      {/* Como Funciona */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">[Como funciona na prática?]</h2>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { number: '01', title: '[Ambiente Bilíngue]', description: '[Descrição placeholder sobre o ambiente de imersão]' },
              { number: '02', title: '[Professores Qualificados]', description: '[Descrição placeholder sobre formação da equipe]' },
              { number: '03', title: '[Currículo Integrado]', description: '[Descrição placeholder sobre integração curricular]' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-xl border bg-card p-8"
              >
                <span className="text-4xl font-bold text-primary/20">{item.number}</span>
                <h3 className="mt-4 font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resultados / Certificações */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">[Resultados e Certificações]</h2>
            <p className="mt-4 text-muted-foreground">
              [Subtítulo sobre parcerias, certificações internacionais, resultados dos alunos]
            </p>
          </motion.div>

          {/* Logos de Parceiros */}
          <div className="flex flex-wrap items-center justify-center gap-8">
            {['[Parceiro 1]', '[Parceiro 2]', '[Parceiro 3]', '[Parceiro 4]'].map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex h-16 w-40 items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground"
              >
                {partner}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection variant="dark" />
    </Layout>
  );
}
