import { focoDaFoto } from '@/lib/focoFotos';
import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

interface HeroCarouselProps {
  images: {
    src: string;
    alt: string;
  }[];
  autoPlayInterval?: number;
}

// Position configs for stacked cards effect - subtle version
const getPositionConfig = (position: number, isMobile: boolean) => {
  const configs = isMobile
    ? [
        { rotate: -1, x: 0, y: 0, scale: 1, zIndex: 30, opacity: 1 },
        { rotate: 2, x: 8, y: -5, scale: 0.95, zIndex: 20, opacity: 0.85 },
        { rotate: -3, x: -6, y: 8, scale: 0.90, zIndex: 10, opacity: 0.7 },
      ]
    : [
        { rotate: -2, x: 0, y: 0, scale: 1, zIndex: 30, opacity: 1 },
        { rotate: 3, x: 15, y: -10, scale: 0.94, zIndex: 20, opacity: 0.9 },
        { rotate: -4, x: -12, y: 15, scale: 0.88, zIndex: 10, opacity: 0.8 },
      ];
  return configs[position] || configs[0];
};

export function HeroCarousel({ images, autoPlayInterval = 3500 }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Memoize images to avoid re-renders
  const displayImages = useMemo(() => images, [images]);

  // Check for mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Autoplay - rotação contínua
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % displayImages.length);
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [autoPlayInterval, displayImages.length]);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' 
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Get relative position (0 = front, 1 = middle, 2 = back)
  const getRelativePosition = (index: number) => {
    const diff = (index - activeIndex + images.length) % images.length;
    return diff;
  };

  return (
    <div className="relative w-full h-full overflow-hidden p-4">
      {/* Images Stack */}
      <div className="relative w-full h-full">
        {displayImages.map((image, index) => {
          const relativePos = getRelativePosition(index);
          const config = getPositionConfig(relativePos, isMobile);
          
          return (
            <motion.div
              key={index}
              className="absolute inset-0 will-change-transform"
              initial={false}
              animate={{
                rotate: config.rotate,
                x: config.x,
                y: prefersReducedMotion ? 0 : config.y,
                scale: config.scale,
                zIndex: config.zIndex,
                opacity: config.opacity,
              }}
              transition={{
                duration: 0.6,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              {/* Floating animation wrapper */}
              <motion.div
                className="w-full h-full"
                animate={
                  prefersReducedMotion
                    ? {}
                    : {
                        y: [0, -8, 0],
                      }
                }
                transition={{
                  duration: 4 + index * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50 bg-muted">
                  {image.src ? (
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                      style={focoDaFoto(image.src)}
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground text-sm">
                      [Imagem {index + 1}]
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Decorative elements */}
      <div className="absolute -bottom-6 -left-6 h-20 w-20 md:h-24 md:w-24 rounded-3xl bg-brand-yellow/40 -z-10" />
      <div className="absolute -right-4 -top-4 h-14 w-14 md:h-16 md:w-16 rounded-full bg-brand-blue/30 -z-10" />
      <div className="absolute bottom-1/3 -right-6 md:-right-8 h-10 w-10 md:h-12 md:w-12 rounded-2xl bg-brand-green/25 -z-10" />

      {/* Dot indicators */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-40">
        {displayImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? 'bg-brand-blue w-6'
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
            }`}
            aria-label={`Ver imagem ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
