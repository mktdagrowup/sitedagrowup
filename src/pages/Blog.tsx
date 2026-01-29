import { Layout } from '@/components/layout/Layout';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { CTASection } from '@/components/shared/CTASection';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const categories = [
  '[Educação Bilíngue]',
  '[Desenvolvimento Infantil]',
  '[Dicas para Pais]',
  '[Novidades da Escola]',
];

const blogPosts = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  title: `[Título do Artigo ${i + 1} - placeholder]`,
  excerpt: '[Resumo do artigo placeholder - 2-3 linhas sobre o conteúdo do post]',
  category: categories[i % categories.length],
  date: '[DD/MM/AAAA]',
  slug: `artigo-${i + 1}`,
}));

export default function Blog() {
  return (
    <Layout>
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
            <h1 className="heading-display">[Blog Grow Up]</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              [Subtítulo - conteúdos sobre educação bilíngue, desenvolvimento infantil e dicas para pais]
            </p>

            {/* Search */}
            <div className="relative mt-8">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="[Buscar artigos...]"
                className="h-12 pl-12 pr-4"
              />
            </div>

            {/* Categories */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Link
                  key={category}
                  to={`/blog/categoria/${category.toLowerCase().replace(/[\[\]]/g, '').replace(/\s/g, '-')}`}
                  className="rounded-full bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {category}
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
                      [Imagem Artigo {post.id}]
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mt-4">
                    <span className="text-sm font-medium text-primary">{post.category}</span>
                    <h2 className="mt-2 font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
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

          {/* Pagination Placeholder */}
          <div className="mt-12 flex justify-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground">
              1
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-sm font-medium">
              2
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-sm font-medium">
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
            <h2 className="heading-section">[Receba nossos conteúdos]</h2>
            <p className="mt-4 text-muted-foreground">
              [Placeholder para texto sobre newsletter - dicas, novidades, conteúdos exclusivos]
            </p>
            <div className="mt-6 flex gap-3">
              <Input
                type="email"
                placeholder="[Seu melhor e-mail]"
                className="h-12"
              />
              <button className="btn-cta-primary whitespace-nowrap">
                Inscrever
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}
