import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { timelineData } from '@/data/timelineData';

export function InteractiveTimeline() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setActiveIndex(prev => (prev === index ? null : index));
  };

  return (
    <section className="section-padding bg-secondary/20">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center mb-12"
        >
          <span className="badge-primary">Nossa Trajetória</span>
          <h2 className="heading-section mt-4">
            Mais de 5 anos construindo a{' '}
            <span className="text-brand-green">educação bilíngue</span> em Santo André
          </h2>
          <p className="mt-4 text-muted-foreground">
            Clique em cada fase para conhecer nossa história.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="mx-auto max-w-[720px] flex flex-col gap-3">
          {timelineData.map((item, index) => {
            const isOpen = activeIndex === index;
            const isLast = index === timelineData.length - 1;
            const contentId = `timeline-content-${index}`;

            return (
              <div key={index} className="relative flex gap-4 md:gap-6">
                {/* Timeline indicator */}
                <div className="flex flex-col items-center">
                  <div className="h-10 w-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-xl">
                    {item.icon}
                  </div>
                  {!isLast && (
                    <div className="flex-1 w-1 bg-primary/30 mt-2 rounded-full" />
                  )}
                </div>

                {/* Card */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`flex-1 mb-3 rounded-xl border p-5 cursor-pointer transition-shadow duration-300 ${
                    isOpen
                      ? 'bg-green-50 border-primary/20 shadow-md'
                      : 'bg-card border-border hover:shadow-lg'
                  }`}
                  onClick={() => toggle(index)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggle(index);
                    }
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={contentId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="mt-4 text-[15px] leading-[1.7] text-foreground/90">
                          {item.body}
                        </p>
                        {item.cta_label && item.cta_link && (
                          <Link
                            to={item.cta_link}
                            className="btn-cta-primary inline-flex items-center gap-2 mt-6"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {item.cta_label}
                          </Link>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
