import { Layout } from '@/components/layout/Layout';
import { CTASection } from '@/components/shared/CTASection';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { BookOpen } from 'lucide-react';

export default function Blog() {
  return (
    <Layout>
      <Helmet>
        <title>Blog | Grow Up Escola Bilíngue</title>
        <meta
          name="description"
          content="Em breve, conteúdos da Grow Up sobre educação bilíngue, desenvolvimento infantil e a rotina da escola em Santo André."
        />
        <link rel="canonical" href="https://www.growupescola.com.br/blog" />
      </Helmet>

      <section className="pt-28 pb-8 lg:pb-12 bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h1 className="heading-display">Blog Grow Up</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Estamos preparando os primeiros conteúdos sobre educação bilíngue
              e o dia a dia da escola.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-xl rounded-3xl border bg-card p-8 md:p-12 text-center shadow-card"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <BookOpen className="h-7 w-7 text-primary" />
            </div>
            <h2 className="mt-6 font-display text-2xl font-bold">Em breve</h2>
            <p className="mt-3 text-muted-foreground">
              Ainda não há artigos publicados. Enquanto isso, conheça a metodologia
              ou agende uma visita à escola.
            </p>
          </motion.div>
        </div>
      </section>

      <CTASection
        headline="Quer conhecer a Grow Up pessoalmente?"
        subheadline="Agende uma visita e veja na prática a rotina bilíngue da escola."
        ctaText="Agendar Visita"
      />
    </Layout>
  );
}
