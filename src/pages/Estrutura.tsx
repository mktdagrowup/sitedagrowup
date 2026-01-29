import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { CTASection } from '@/components/shared/CTASection';
import { motion } from 'framer-motion';
import { Shield, Camera, Leaf, Utensils } from 'lucide-react';

const ambientes = [
  { name: 'Salas de Aula', count: '[X] fotos' },
  { name: 'Playground', count: '[X] fotos' },
  { name: 'Biblioteca', count: '[X] fotos' },
  { name: 'Refeitório', count: '[X] fotos' },
  { name: 'Área Externa', count: '[X] fotos' },
  { name: 'Laboratórios', count: '[X] fotos' },
];

const seguranca = [
  { icon: Camera, title: '[Monitoramento 24h]', description: '[Descrição placeholder sobre câmeras e segurança]' },
  { icon: Shield, title: '[Acesso controlado]', description: '[Descrição placeholder sobre controle de entrada/saída]' },
  { icon: Leaf, title: '[Espaços adequados]', description: '[Descrição placeholder sobre adequação dos espaços]' },
  { icon: Utensils, title: '[Cozinha própria]', description: '[Descrição placeholder sobre alimentação]' },
];

const allImages = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  alt: `[Foto ${i + 1}]`,
  category: ambientes[i % ambientes.length].name,
}));

export default function Estrutura() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredImages = activeCategory
    ? allImages.filter((img) => img.category === activeCategory)
    : allImages;

  return (
    <Layout>
      <Breadcrumbs items={[{ label: 'Estrutura' }]} />

      <Hero
        variant="page"
        headline="[Nossa Estrutura]"
        subheadline="[Subtítulo placeholder - ambientes pensados para o desenvolvimento integral, segurança e conforto]"
      />

      {/* Visão Geral */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="heading-section">[Espaços que inspiram]</h2>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 1 - placeholder sobre a estrutura física, metragem, quantidade de salas]
              </p>
              <p className="mt-4 text-muted-foreground">
                [Parágrafo 2 - placeholder sobre como os espaços foram pensados para cada faixa etária]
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
                [Imagem aérea ou fachada da escola]
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ambientes - Cards */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">[Nossos Ambientes]</h2>
            <p className="mt-4 text-muted-foreground">
              [Subtítulo sobre os diferentes espaços da escola]
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ambientes.map((ambiente, index) => (
              <motion.div
                key={ambiente.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group overflow-hidden rounded-xl border bg-card"
              >
                <div className="aspect-video bg-muted">
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    [Imagem {ambiente.name}]
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-lg font-semibold">{ambiente.name}</h3>
                  <p className="text-sm text-muted-foreground">{ambiente.count}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria Filtrada */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h2 className="heading-section text-center">[Galeria Completa]</h2>
          </motion.div>

          {/* Filtros */}
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setActiveCategory(null)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === null
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground hover:bg-secondary/80'
              }`}
            >
              Todos
            </button>
            {ambientes.map((ambiente) => (
              <button
                key={ambiente.name}
                onClick={() => setActiveCategory(ambiente.name)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === ambiente.name
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                {ambiente.name}
              </button>
            ))}
          </div>

          {/* Grid de Imagens */}
          <motion.div
            layout
            className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
          >
            {filteredImages.slice(0, 12).map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="aspect-square overflow-hidden rounded-xl bg-muted"
              >
                <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
                  {image.alt}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Segurança */}
      <GridDiferenciais
        title="[Segurança e Conforto]"
        subtitle="[Subtítulo sobre os cuidados com segurança e bem-estar]"
        items={seguranca}
        columns={4}
      />

      <CTASection />
    </Layout>
  );
}
