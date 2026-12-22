import { Layout } from '@/components/layout/Layout';
import { CTASection } from '@/components/shared/CTASection';
import { BlogCard } from '@/components/shared/BlogCard';
import { blogPosts } from '@/data/blogPosts';
import { Helmet } from 'react-helmet-async';

export default function Blog() {
  return (
    <Layout>
      <Helmet>
        <title>Blog | Grow Up Escola Bilíngue em Santo André</title>
        <meta
          name="description"
          content="Textos da Grow Up para as famílias: adaptação escolar, inglês na infância e como escolher uma escola bilíngue em Santo André."
        />
        <link rel="canonical" href="https://www.growupescola.com.br/blog" />
      </Helmet>

      <section className="pt-28 pb-8 lg:pb-12 bg-secondary/30">
        <div className="container-custom mx-auto max-w-2xl text-center">
          <h1 className="heading-display">Blog Grow Up</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Conversas sobre infância, adaptação e a vida em dois idiomas.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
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
