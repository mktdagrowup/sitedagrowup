import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { WaveDivider } from './WaveDivider';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  avatar?: string;
}

const defaultTestimonials: Testimonial[] = [
  {
    id: '1',
    name: '[Nome do Pai/Mãe 1]',
    role: '[Mãe do(a) [Nome], Educação Infantil]',
    text: '[Depoimento placeholder - texto sobre a experiência da família com a escola, resultados observados na criança, satisfação com a metodologia bilíngue]',
  },
  {
    id: '2',
    name: '[Nome do Pai/Mãe 2]',
    role: '[Pai do(a) [Nome], Fundamental I]',
    text: '[Depoimento placeholder - texto sobre a evolução do filho, segurança, confiança na equipe pedagógica]',
  },
  {
    id: '3',
    name: '[Nome do Pai/Mãe 3]',
    role: '[Mãe do(a) [Nome], Berçário]',
    text: '[Depoimento placeholder - texto sobre cuidado, atenção, adaptação do bebê]',
  },
  {
    id: '4',
    name: '[Nome do Pai/Mãe 4]',
    role: '[Mãe do(a) [Nome], Educação Infantil]',
    text: '[Depoimento placeholder - texto sobre desenvolvimento, atividades, comunicação]',
  },
  {
    id: '5',
    name: '[Nome do Pai/Mãe 5]',
    role: '[Pai do(a) [Nome], Fundamental I]',
    text: '[Depoimento placeholder - texto sobre resultados acadêmicos, fluência em inglês]',
  },
  {
    id: '6',
    name: '[Nome do Pai/Mãe 6]',
    role: '[Mãe do(a) [Nome], Berçário]',
    text: '[Depoimento placeholder - texto sobre tranquilidade, profissionalismo]',
  },
];

interface DepoimentosCarouselProps {
  title?: string | ReactNode;
  testimonials?: Testimonial[];
  showWaves?: boolean;
}

export function DepoimentosCarousel({
  title = 'O que dizem as famílias',
  testimonials = defaultTestimonials,
  showWaves = false,
}: DepoimentosCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 3;
  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  const next = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <>
      {showWaves && <WaveDivider color="blue" />}
      <section className="section-padding section-blue overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 md:mb-12 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="heading-section">{title}</h2>
              <p className="mt-2 text-muted-foreground">
                Mais de 500 famílias confiam na Grow Up
              </p>
            </motion.div>

            {/* Desktop navigation arrows */}
            <div className="hidden md:flex gap-2">
              <button
                onClick={prev}
                disabled={currentIndex === 0}
                className="flex h-10 w-10 items-center justify-center rounded-full border bg-card transition-all hover:bg-primary hover:text-primary-foreground hover:border-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-card disabled:hover:text-foreground"
                aria-label="Anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                disabled={currentIndex === maxIndex}
                className="flex h-10 w-10 items-center justify-center rounded-full border bg-card transition-all hover:bg-primary hover:text-primary-foreground hover:border-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-card disabled:hover:text-foreground"
                aria-label="Próximo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Mobile: Horizontal scroll with snap, Desktop: Animated slider */}
          {/* Mobile version */}
          <div className="flex gap-4 overflow-x-auto snap-x-mandatory hide-scrollbar pb-4 -mx-4 px-4 md:hidden">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="snap-center shrink-0 w-[85%] sm:w-[75%]"
              >
                <TestimonialCard testimonial={testimonial} />
              </motion.div>
            ))}
          </div>

          {/* Desktop version - animated slider */}
          <div className="relative hidden md:block">
            <motion.div
              className="flex gap-6"
              animate={{ x: `-${currentIndex * (100 / itemsPerView + 2)}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="min-w-[calc(50%-1rem)] lg:min-w-[calc(33.333%-1rem)] flex-shrink-0"
                >
                  <TestimonialCard testimonial={testimonial} />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Mobile Navigation Dots */}
          <div className="mt-4 flex justify-center gap-2 md:hidden">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`h-2 w-2 rounded-full transition-colors ${
                  index === 0 ? 'bg-primary' : 'bg-muted-foreground/30'
                }`}
                aria-label={`Ir para depoimento ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="h-full rounded-3xl border bg-card p-5 md:p-6 shadow-card">
      {/* Stars - vibrant yellow */}
      <div className="flex gap-1 mb-3 md:mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="h-4 w-4 md:h-5 md:w-5 fill-brand-yellow text-brand-yellow" />
        ))}
      </div>
      
      <Quote className="h-6 w-6 md:h-8 md:w-8 text-brand-blue" />
      <p className="mt-3 md:mt-4 text-sm md:text-base text-foreground leading-relaxed line-clamp-4 md:line-clamp-none">
        "{testimonial.text}"
      </p>
      <div className="mt-4 md:mt-6 flex items-center gap-3">
        <div className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-muted flex items-center justify-center overflow-hidden shrink-0">
          {testimonial.avatar ? (
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-base md:text-lg font-semibold text-muted-foreground">
              {testimonial.name.charAt(1)}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-foreground truncate">{testimonial.name}</p>
          <p className="text-xs md:text-sm text-muted-foreground truncate">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}
