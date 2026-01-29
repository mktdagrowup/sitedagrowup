import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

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
  title?: string;
  testimonials?: Testimonial[];
}

export function DepoimentosCarousel({
  title = '[O que as famílias dizem]',
  testimonials = defaultTestimonials,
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
    <section className="section-padding bg-background overflow-hidden">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="heading-section">{title}</h2>
            <p className="mt-2 text-muted-foreground">
              [Subtítulo com prova social - ex: Mais de X famílias confiam na Grow Up]
            </p>
          </motion.div>

          <div className="hidden md:flex gap-2">
            <button
              onClick={prev}
              disabled={currentIndex === 0}
              className="flex h-10 w-10 items-center justify-center rounded-full border bg-card transition-colors hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              disabled={currentIndex === maxIndex}
              className="flex h-10 w-10 items-center justify-center rounded-full border bg-card transition-colors hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Próximo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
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
                className="min-w-[calc(100%-1rem)] md:min-w-[calc(50%-1rem)] lg:min-w-[calc(33.333%-1rem)] flex-shrink-0"
              >
                <div className="h-full rounded-2xl border bg-card p-6 shadow-sm">
                  <Quote className="h-8 w-8 text-primary/30" />
                  <p className="mt-4 text-foreground leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                      {testimonial.avatar ? (
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-lg font-semibold text-muted-foreground">
                          {testimonial.name.charAt(1)}
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile Navigation Dots */}
        <div className="mt-6 flex justify-center gap-2 md:hidden">
          {Array.from({ length: testimonials.length }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(Math.min(index, maxIndex))}
              className={`h-2 w-2 rounded-full transition-colors ${
                index === currentIndex ? 'bg-primary' : 'bg-muted'
              }`}
              aria-label={`Ir para depoimento ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
