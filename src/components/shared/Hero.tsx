import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { FloatingBlobs } from './FloatingBlobs';

interface HeroProps {
  variant?: 'home' | 'page' | 'ciclo';
  badge?: string;
  headline: string | ReactNode;
  subheadline?: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
  children?: ReactNode;
  accentColor?: 'green' | 'sky' | 'blue';
}

export function Hero({
  variant = 'page',
  badge,
  headline,
  subheadline,
  ctaText = 'Agendar Visita',
  ctaHref = '/contato',
  secondaryCtaText,
  secondaryCtaHref,
  imageSrc,
  imageAlt = 'Imagem',
  children,
  accentColor = 'blue',
}: HeroProps) {
  const accentBgMap = {
    green: 'section-green',
    sky: 'section-sky',
    blue: 'section-blue',
  };

  if (variant === 'home') {
    return (
      <section className="relative min-h-[90vh] overflow-hidden hero-gradient">
        <FloatingBlobs variant="hero" />
        
        <div className="container-custom relative z-10 flex min-h-[90vh] items-center pt-20">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center"
            >
              {badge && (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="badge-primary mb-4 w-fit"
                >
                  {badge}
                </motion.span>
              )}
              <h1 className="heading-display text-foreground">
                {headline}
              </h1>
              {subheadline && (
                <p className="mt-6 text-lg text-muted-foreground md:text-xl leading-relaxed">
                  {subheadline}
                </p>
              )}
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to={ctaHref}>
                  <Button className="btn-cta-primary" size="lg">
                    {ctaText}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                {secondaryCtaText && secondaryCtaHref && (
                  <Link to={secondaryCtaHref}>
                    <Button variant="outline" size="lg" className="btn-cta-secondary">
                      {secondaryCtaText}
                    </Button>
                  </Link>
                )}
              </div>
              {children}
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-2xl">
                {imageSrc ? (
                  <img
                    src={imageSrc}
                    alt={imageAlt}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    [Imagem Hero Principal]
                  </div>
                )}
              </div>
              {/* Decorative Elements - vibrant brand colors */}
              <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-3xl bg-brand-yellow/40" />
              <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-brand-blue/30" />
              <div className="absolute bottom-1/3 -right-8 h-12 w-12 rounded-2xl bg-brand-green/25" />
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  // Page & Ciclo variants
  return (
    <section className={`relative overflow-hidden ${variant === 'ciclo' ? `${accentBgMap[accentColor]}` : 'section-sky'}`}>
      <FloatingBlobs variant="section" />
      <div className="container-custom section-padding relative z-10 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`mx-auto max-w-3xl text-center ${variant === 'ciclo' ? 'lg:text-left lg:mx-0 lg:max-w-none lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center' : ''}`}
        >
          <div>
            {badge && (
              <span className={`mb-4 inline-block font-semibold px-4 py-1.5 rounded-full text-sm ${
                accentColor === 'green' ? 'bg-brand-green text-white' :
                accentColor === 'sky' ? 'bg-brand-yellow text-foreground' :
                'bg-brand-blue text-white'
              }`}>
                {badge}
              </span>
            )}
            <h1 className="heading-display">
              {headline}
            </h1>
            {subheadline && (
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                {subheadline}
              </p>
            )}
            {(ctaText || children) && (
              <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                {ctaText && (
                  <Link to={ctaHref}>
                    <Button className="btn-cta-primary">
                      {ctaText}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                )}
                {children}
              </div>
            )}
          </div>

          {variant === 'ciclo' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 lg:mt-0"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-xl">
                {imageSrc ? (
                  <img
                    src={imageSrc}
                    alt={imageAlt}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    [Imagem do Ciclo]
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
