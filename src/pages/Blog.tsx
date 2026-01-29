import { Layout } from '@/components/layout/Layout';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { CTASection } from '@/components/shared/CTASection';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, ArrowRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const categories = [
  { name: 'Educação Bilíngue', slug: 'educacao-bilingue' },
  { name: 'Desenvolvimento Infantil', slug: 'desenvolvimento-infantil' },
  { name: 'Dicas para Pais', slug: 'dicas-para-pais' },
  { name: 'Vida na Escola', slug: 'vida-na-escola' },
];

const blogPosts = [
  {
    id: 1,
    title: 'Como a educação bilíngue impacta o desenvolvimento cognitivo do seu filho',
    excerpt: 'Estudos mostram que crianças bilíngues desenvolvem maior flexibilidade cognitiva, melhor capacidade de concentração e habilidades de resolução de problemas mais avançadas.',
    category: 'Educação Bilíngue',
    date: '[Data]',
    slug: 'educacao-bilingue-desenvolvimento-cognitivo',
  },
  {
    id: 2,
    title: '7 sinais de que seu filho está pronto para a escola',
    excerpt: 'Identificar o momento certo para iniciar a vida escolar é uma dúvida comum entre pais. Conheça os indicadores de prontidão que podem ajudar nessa decisão.',
    category: 'Desenvolvimento Infantil',
    date: '[Data]',
    slug: 'sinais-filho-pronto-escola',
  },
  {
    id: 3,
    title: 'Adaptação escolar: como ajudar seu filho nos primeiros dias',
    excerpt: 'Os primeiros dias na escola podem ser desafiadores. Descubra estratégias para tornar esse período mais tranquilo para toda a família.',
    category: 'Dicas para Pais',
    date: '[Data]',
    slug: 'adaptacao-escolar-primeiros-dias',
  },
  {
    id: 4,
    title: 'Por que escolher uma escola bilíngue desde o berçário?',
    excerpt: 'Os primeiros anos de vida são a janela de ouro para aquisição de idiomas. Entenda os benefícios de começar cedo a imersão bilíngue.',
    category: 'Educação Bilíngue',
    date: '[Data]',
    slug: 'escola-bilingue-desde-bercario',
  },
  {
    id: 5,
    title: 'A importância do brincar para o desenvolvimento infantil',
    excerpt: 'Brincar não é apenas diversão: é a principal forma de aprendizado na infância. Saiba como valorizamos o brincar na nossa metodologia.',
    category: 'Desenvolvimento Infantil',
    date: '[Data]',
    slug: 'importancia-brincar-desenvolvimento',
  },
  {
    id: 6,
    title: 'Como praticar inglês em casa com seu filho',
    excerpt: 'Dicas práticas para reforçar o aprendizado bilíngue no dia a dia da família, mesmo que você não seja fluente em inglês.',
    category: 'Dicas para Pais',
    date: '[Data]',
    slug: 'praticar-ingles-casa-filho',
  },
];

export default function Blog() {
  return (
    <Layout>
      <Helmet>
        <title>Blog | Dicas de Educação Bilíngue e Desenvolvimento Infantil</title>
        <meta 
          name="description" 
          content="Conteúdos sobre educação bilíngue, desenvolvimento infantil e dicas para pais. Artigos escritos por especialistas da Grow Up Escola Bilíngue." 
        />
        <meta name="keywords" content="blog educação bilíngue, dicas pais educação infantil, desenvolvimento infantil, bilinguismo crianças" />
        <link rel="canonical" href="https://www.growupescola.com.br/blog" />
      </Helmet>

      <Breadcrumbs items={[{ label: 'Blog' }]} />

      {/* Hero Blog */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h1 className="heading-display">Blog Grow Up</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Conteúdos sobre educação bilíngue, desenvolvimento infantil e 
              dicas práticas para você apoiar a jornada do seu filho.
            </p>

            {/* Search */}
            <div className="relative mt-8">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar artigos..."
                className="h-12 pl-12 pr-4"
                aria-label="Buscar artigos no blog"
              />
            </div>

            {/* Categories */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  to={`/blog/categoria/${category.slug}`}
                  className="rounded-full bg-card border px-4 py-2 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Link to={`/blog/${post.slug}`} className="block">
                  {/* Image */}
                  <div className="aspect-[16/10] overflow-hidden rounded-xl bg-muted">
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground transition-transform duration-500 group-hover:scale-105">
                      [Imagem do Artigo]
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mt-4">
                    <span className="text-sm font-medium text-primary">{post.category}</span>
                    <h2 className="mt-2 font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-muted-foreground line-clamp-2">{post.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {post.date}
                      </div>
                      <span className="flex items-center gap-1 text-sm font-medium text-primary">
                        Ler mais
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex justify-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground">
              1
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-sm font-medium hover:bg-secondary cursor-pointer">
              2
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-sm font-medium hover:bg-secondary cursor-pointer">
              3
            </span>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-xl text-center"
          >
            <h2 className="heading-section">Receba nossos conteúdos</h2>
            <p className="mt-4 text-muted-foreground">
              Assine nossa newsletter e receba dicas de educação, desenvolvimento 
              infantil e novidades da Grow Up diretamente no seu e-mail.
            </p>
            <form className="mt-6 flex gap-3">
              <Input
                type="email"
                placeholder="Seu melhor e-mail"
                className="h-12"
                required
                aria-label="E-mail para newsletter"
              />
              <button type="submit" className="btn-cta-primary whitespace-nowrap">
                Inscrever
              </button>
            </form>
            <p className="mt-3 text-xs text-muted-foreground">
              Enviamos no máximo 2 e-mails por mês. Sem spam, prometemos.
            </p>
          </motion.div>
        </div>
      </section>

      <CTASection 
        headline="Quer conhecer a Grow Up pessoalmente?"
        subheadline="Agende uma visita e veja na prática tudo que você lê aqui no blog."
        ctaText="Agendar Visita"
      />
    </Layout>
  );
}
