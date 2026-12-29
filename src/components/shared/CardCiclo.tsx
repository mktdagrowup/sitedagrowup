import { focoDaFoto } from '@/lib/focoFotos';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface CardCicloProps {
  title: string;
  ageRange: string;
  description: string;
  href: string;
  imageSrc?: string;
  index?: number;
  variant?: 'bercario' | 'infantil' | 'fundamental';
}

const variantStyles = {
  bercario: {
    labelClass: 'label-bercario',
    accentColor: 'hsl(142, 71%, 45%)',
    borderColor: 'border-l-4 border-l-brand-green',
  },
  infantil: {
    labelClass: 'label-infantil',
    accentColor: 'hsl(45, 93%, 47%)',
    borderColor: 'border-l-4 border-l-brand-yellow',
  },
  fundamental: {
    labelClass: 'label-fundamental',
    accentColor: 'hsl(217, 91%, 53%)',
    borderColor: 'border-l-4 border-l-brand-blue',
  },
};

export function CardCiclo({
  title,
  ageRange,
  description,
  href,
  imageSrc,
  index = 0,
  variant = 'bercario',
}: CardCicloProps) {
  const styles = variantStyles[variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="h-full"
    >
      <Link
        to={href}
        className={`group block h-full overflow-hidden rounded-2xl md:rounded-3xl border bg-card card-hover ${styles.borderColor} active:scale-98`}
      >
        {/* Image - taller aspect ratio on mobile */}
        <div className="aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-muted relative">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              style={focoDaFoto(imageSrc)}
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground text-sm">
              [Imagem {title}]
            </div>
          )}
          {/* Overlay gradient on hover */}
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
            style={{ background: `linear-gradient(135deg, ${styles.accentColor} 0%, transparent 100%)` }}
          />
        </div>

        {/* Content - more compact on mobile */}
        <div className="p-4 md:p-6">
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles.labelClass}`}>
            {ageRange}
          </span>
          <h3 className="heading-subsection mt-2 md:mt-3 text-foreground">
            {title}
          </h3>
          <p className="mt-1.5 md:mt-2 text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
          <div className="mt-3 md:mt-4 flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
            <span>Saiba mais</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
