import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { BlogPostData } from '@/data/blogPosts';

interface BlogCardProps {
  post: BlogPostData;
  headingLevel?: 'h2' | 'h3';
}

export function BlogCard({ post, headingLevel: Heading = 'h2' }: BlogCardProps) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-card transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={post.image}
          alt={post.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-semibold text-primary">{post.category}</p>
        <Heading className="mt-2 font-display text-xl font-bold leading-snug">{post.title}</Heading>
        <p className="mt-3 flex-1 text-muted-foreground">{post.description}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-semibold text-primary">
          Ler o texto
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
