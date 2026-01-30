import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { FloatingBlobs } from './FloatingBlobs';
import { HeroCarousel } from './HeroCarousel';

interface HeroImage {
  src: string;
  alt: string;
}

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
  images?: HeroImage[];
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
  images,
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
      <section className="relative min-h-[85vh] lg:min-h-[90vh] overflow-hidden hero-gradient">
        {/* Floating blobs - smaller on mobile */}
        <div className="hidden md:block">
          <FloatingBlobs variant="hero" />
        </div>
        
        <div className="container-custom relative z-10 flex min-h-[85vh] lg:min-h-[90vh] items-center pt-8 lg:pt-20">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 w-full">
            {/* Mobile: Image first, then content */}
            {/* Desktop: Content left, image right */}
            
            {/* Mobile Image/Carousel (shown first on mobile, hidden on desktop) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative lg:hidden order-1"
            >
              <div className="aspect-[4/5] sm:aspect-[4/3] mx-auto max-w-md pb-8">
                {images && images.length > 0 ? (
                  <HeroCarousel images={images} />
                ) : imageSrc ? (
                  <div className="w-full h-full rounded-3xl overflow-hidden shadow-xl bg-muted">
                    <img
                      src={imageSrc}
                      alt={imageAlt}
                      className="h-full w-full object-cover"
                      loading="eager"
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground text-sm rounded-3xl bg-muted">
                    [Imagem Hero]
                  </div>
                )}
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col justify-center order-2 lg:order-1 text-center lg:text-left"
            >
              {badge && (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="badge-primary mb-4 w-fit mx-auto lg:mx-0"
                >
                  {badge}
                </motion.span>
              )}
              <h1 className="heading-display text-foreground">
                {headline}
              </h1>
              {subheadline && (
                <p className="mt-4 lg:mt-6 text-base lg:text-xl text-muted-foreground leading-relaxed line-clamp-3 lg:line-clamp-none">
                  {subheadline}
                </p>
              )}
              {/* CTAs hidden on mobile (BottomActionBar handles it) */}
              <div className="mt-8 hidden lg:flex flex-wrap gap-4 justify-center lg:justify-start">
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

            {/* Desktop Image/Carousel (hidden on mobile, shown on desktop) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block order-2 pb-12"
            >
              <div className="aspect-[4/3]">
                {images && images.length > 0 ? (
                  <HeroCarousel images={images} />
                ) : imageSrc ? (
                  <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl bg-muted">
                    <img
                      src={imageSrc}
                      alt={imageAlt}
                      className="h-full w-full object-cover"
                      loading="eager"
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground rounded-3xl bg-muted">
                    [Imagem Hero Principal]
                  </div>
                )}
              </div>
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
              className="mt-8 lg:mt-0 overflow-hidden"
            >
              <div className="aspect-[4/3] p-4">
                {images && images.length > 0 ? (
                  <HeroCarousel images={images} />
                ) : imageSrc ? (
                  <div className="w-full h-full rounded-3xl overflow-hidden shadow-xl bg-muted">
                    <img
                      src={imageSrc}
                      alt={imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground rounded-3xl bg-muted">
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
