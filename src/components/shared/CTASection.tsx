import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { WaveDivider } from './WaveDivider';

interface CTASectionProps {
  variant?: 'default' | 'dark';
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  ctaHref?: string;
}

export function CTASection({
  variant = 'default',
  headline = 'Pronto para conhecer a Grow Up?',
  subheadline = 'Agende uma visita e veja de perto como transformamos o aprendizado do seu filho.',
  ctaText = 'Agendar Visita',
  ctaHref = '/contato',
}: CTASectionProps) {
  const isDark = variant === 'dark';

  return (
    <>
      <WaveDivider color={isDark ? 'blue' : 'background'} flip />
      <section
        className={`section-padding relative overflow-hidden ${
          isDark ? 'bg-gradient-to-br from-brand-blue via-brand-green to-brand-blue text-white' : 'section-yellow'
        }`}
      >
        {/* Background pattern for dark variant */}
        {isDark && (
          <div className="absolute inset-0 opacity-10 pattern-dots" />
        )}
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2
              className={`heading-section ${
                isDark ? 'text-white' : 'text-foreground'
              }`}
            >
              {headline}
            </h2>
            <p
              className={`mt-4 text-lg leading-relaxed ${
                isDark ? 'text-white/90' : 'text-muted-foreground'
              }`}
            >
              {subheadline}
            </p>
            <Link to={ctaHref} className="mt-8 inline-block">
                <Button
                  size="lg"
                  className={
                    isDark
                      ? 'bg-white text-brand-blue hover:bg-white/90 rounded-full px-8 min-h-[48px] font-bold shadow-lg hover:scale-105 transition-transform'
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
    </>
  );
}
