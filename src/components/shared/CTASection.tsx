import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  variant?: 'default' | 'dark';
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  ctaHref?: string;
}

export function CTASection({
  variant = 'default',
  headline = '[Pronto para conhecer a Grow Up?]',
  subheadline = '[Subtítulo CTA - placeholder para texto de urgência ou benefício final]',
  ctaText = 'Agendar Visita',
  ctaHref = '/contato',
}: CTASectionProps) {
  const isDark = variant === 'dark';

  return (
    <section
      className={`section-padding ${
        isDark ? 'bg-primary text-primary-foreground' : 'bg-secondary/30'
      }`}
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2
            className={`heading-section ${
              isDark ? 'text-primary-foreground' : 'text-foreground'
            }`}
          >
            {headline}
          </h2>
          <p
            className={`mt-4 ${
              isDark ? 'text-primary-foreground/80' : 'text-muted-foreground'
            }`}
          >
            {subheadline}
          </p>
          <Link to={ctaHref} className="mt-8 inline-block">
            <Button
              size="lg"
              className={
                isDark
                  ? 'bg-primary-foreground text-primary hover:bg-primary-foreground/90'
                  : 'btn-cta-primary'
              }
            >
              {ctaText}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
