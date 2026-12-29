import { focoDaFoto } from '@/lib/focoFotos';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Layout } from '@/components/layout/Layout';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { BlogCard } from '@/components/shared/BlogCard';
import { CTASection } from '@/components/shared/CTASection';
import { blogPosts } from '@/data/blogPosts';
import NotFound from './NotFound';

const SITE = 'https://www.growupescola.com.br';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) return <NotFound />;

  const url = `${SITE}/blog/${post.slug}`;
  const image = `${SITE}${post.image}`;
  const others = blogPosts.filter((item) => item.slug !== post.slug);

  return (
    <Layout>
      <Helmet>
        <title>{`${post.title} | Grow Up`}</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.description,
            image,
            mainEntityOfPage: url,
            inLanguage: 'pt-BR',
            author: { '@type': 'Organization', name: 'Grow Up Escola Bilíngue', url: SITE },
            publisher: { '@type': 'Organization', name: 'Grow Up Escola Bilíngue', url: SITE },
          })}
        </script>
      </Helmet>

      <div className="pt-16 lg:pt-0">
        <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: post.title }]} />
      </div>

      <article className="container-custom pb-16 pt-6">
        <header className="mx-auto max-w-3xl">
          <p className="font-semibold text-primary">{post.category}</p>
          <h1 className="heading-display mt-2">{post.title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">Equipe Grow Up · {post.readingTime}</p>
        </header>

        <img
          src={post.image}
          alt={post.imageAlt}
          className="mx-auto mt-8 aspect-[16/9] w-full max-w-4xl rounded-3xl object-cover"
          style={focoDaFoto(post.image)}
        />

        <div className="mx-auto mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/85 [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-5 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:leading-snug [&_h2]:text-foreground [&_li]:pl-1 [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-3 [&_ul]:pl-6">
          {post.content}
        </div>
      </article>

      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <h2 className="heading-section text-center">Leia também</h2>
          <div className="mx-auto mt-10 grid max-w-4xl gap-8 md:grid-cols-2">
            {others.map((item) => (
              <BlogCard key={item.slug} post={item} headingLevel="h3" />
            ))}
          </div>
        </div>
      </section>

      <CTASection headline={post.ctaHeadline} subheadline={post.ctaText} ctaText="Agendar Visita" />
    </Layout>
  );
}
