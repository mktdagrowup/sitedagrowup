import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { CTASection } from '@/components/shared/CTASection';
import { motion } from 'framer-motion';
import { Heart, Target, Eye, Users } from 'lucide-react';

const valores = [
  { icon: Heart, title: '[Valor 1]', description: '[Descrição placeholder sobre o primeiro valor da escola]' },
  { icon: Target, title: '[Valor 2]', description: '[Descrição placeholder sobre o segundo valor da escola]' },
  { icon: Eye, title: '[Valor 3]', description: '[Descrição placeholder sobre o terceiro valor da escola]' },
  { icon: Users, title: '[Valor 4]', description: '[Descrição placeholder sobre o quarto valor da escola]' },
];

const equipe = [
  { name: '[Nome Diretor(a)]', role: '[Direção]', description: '[Bio curta placeholder]' },
  { name: '[Nome Coordenador(a) 1]', role: '[Coordenação Pedagógica]', description: '[Bio curta placeholder]' },
  { name: '[Nome Coordenador(a) 2]', role: '[Coordenação Bilíngue]', description: '[Bio curta placeholder]' },
  { name: '[Nome Profissional]', role: '[Psicopedagogia]', description: '[Bio curta placeholder]' },
];

export default function Sobre() {
  return (
    <Layout>
      <Breadcrumbs items={[{ label: 'Sobre' }]} />

      <Hero
        variant="page"
        headline="[Sobre a Grow Up]"
        subheadline="[Subtítulo placeholder - nossa história, missão e o que nos move]"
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
              <span className="badge-primary">[Quem Somos]</span>
              <h2 className="heading-section mt-4">[Nossa Missão]</h2>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 1 - placeholder sobre a fundação da escola, motivação, propósito]
              </p>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 2 - placeholder sobre a visão de educação, como vemos o desenvolvimento infantil]
              </p>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 3 - placeholder sobre compromisso com as famílias, comunidade]
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted"
            >
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                [Imagem institucional - fundadores ou equipe]
              </div>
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
            <h2 className="heading-section">[Nossa Trajetória]</h2>
          </motion.div>

          <div className="mx-auto max-w-3xl">
            {[
              { year: '[Ano 1]', title: '[Fundação]', description: '[Descrição placeholder do marco]' },
              { year: '[Ano 2]', title: '[Expansão]', description: '[Descrição placeholder do marco]' },
              { year: '[Ano 3]', title: '[Conquista]', description: '[Descrição placeholder do marco]' },
              { year: '[Atual]', title: '[Hoje]', description: '[Descrição placeholder do momento atual]' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex gap-8 pb-12 last:pb-0 ${
                  index % 2 === 0 ? '' : 'flex-row-reverse text-right'
                }`}
              >
                <div className="flex-1">
                  <span className="text-sm font-medium text-primary">{item.year}</span>
                  <h3 className="mt-1 font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-muted-foreground">{item.description}</p>
                </div>
                <div className="relative flex flex-col items-center">
                  <div className="h-4 w-4 rounded-full bg-primary" />
                  {index < 3 && <div className="flex-1 w-px bg-border" />}
                </div>
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <GridDiferenciais
        title="[Nossos Valores]"
        subtitle="[Subtítulo sobre os princípios que guiam nossa prática]"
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
            <h2 className="heading-section">[Nossa Equipe]</h2>
            <p className="mt-4 text-muted-foreground">
              [Subtítulo sobre a equipe - profissionais qualificados, paixão pela educação]
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    [Foto]
                  </div>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{member.name}</h3>
                <p className="text-sm font-medium text-primary">{member.role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection variant="dark" />
    </Layout>
  );
}
