import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { WaveDivider } from './WaveDivider';

interface SectionSplitProps {
  badge?: string;
  title: string | ReactNode;
  description: string;
  ctaText?: string;
  ctaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: 'left' | 'right';
  children?: ReactNode;
  bgColor?: 'white' | 'blue' | 'sky' | 'green' | 'yellow';
  showWaves?: boolean;
}

const bgClasses = {
  white: 'bg-card',
  blue: 'section-blue',
  sky: 'section-sky',
  green: 'section-green',
  yellow: 'section-yellow',
};

export function SectionSplit({
  badge,
  title,
  description,
  ctaText,
  ctaHref = '/contato',
  imageSrc,
  imageAlt = 'Imagem',
  imagePosition = 'right',
  children,
  bgColor = 'green',
  showWaves = false,
}: SectionSplitProps) {
  return (
    <>
      {showWaves && <WaveDivider color={bgColor} />}
      <section className={`section-padding ${bgClasses[bgColor]}`}>
        <div className="container-custom">
          <div className={`grid items-center gap-12 lg:grid-cols-2 ${imagePosition === 'left' ? 'lg:flex-row-reverse' : ''}`}>
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: imagePosition === 'left' ? 20 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={imagePosition === 'left' ? 'lg:order-2' : ''}
            >
              {badge && (
                <span className="badge-primary mb-4 inline-block">{badge}</span>
              )}
              <h2 className="heading-section">{title}</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">{description}</p>
              {children}
              {ctaText && (
                <Link to={ctaHref} className="mt-6 inline-block">
                  <Button variant="outline" className="btn-cta-secondary">
                    {ctaText}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              )}
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: imagePosition === 'left' ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={imagePosition === 'left' ? 'lg:order-1' : ''}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-lg">
                {imageSrc ? (
                  <img
                    src={imageSrc}
                    alt={imageAlt}
                    className="h-full w-full object-cover object-[center_20%]"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    [Imagem da Seção]
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
