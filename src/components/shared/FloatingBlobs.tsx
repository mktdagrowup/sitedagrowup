import { motion } from 'framer-motion';

interface FloatingBlobsProps {
  variant?: 'hero' | 'section';
}

export function FloatingBlobs({ variant = 'hero' }: FloatingBlobsProps) {
  if (variant === 'hero') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Large blue blob - top right */}
        <motion.div
          className="absolute -top-20 -right-20 w-80 h-80 md:w-[500px] md:h-[500px] rounded-full"
          style={{
            background: 'linear-gradient(135deg, hsl(217, 91%, 53%) 0%, hsl(217, 91%, 70%) 100%)',
            filter: 'blur(80px)',
            opacity: 0.25,
          }}
          animate={{
            y: [0, -25, 0],
            x: [0, 20, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Medium yellow blob - center */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 md:w-80 md:h-80 rounded-full"
          style={{
            background: 'linear-gradient(135deg, hsl(45, 93%, 47%) 0%, hsl(45, 93%, 65%) 100%)',
            filter: 'blur(70px)',
            opacity: 0.22,
          }}
          animate={{
            y: [0, 30, 0],
            x: [0, -15, 0],
            scale: [1, 0.95, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
        />
        
        {/* Green blob - bottom left */}
        <motion.div
          className="absolute bottom-10 -left-16 w-56 h-56 md:w-72 md:h-72 rounded-full"
          style={{
            background: 'linear-gradient(135deg, hsl(142, 71%, 45%) 0%, hsl(142, 71%, 60%) 100%)',
            filter: 'blur(60px)',
            opacity: 0.23,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 25, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 4,
          }}
        />

        {/* Small red blob - accent */}
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-32 h-32 md:w-40 md:h-40 rounded-full"
          style={{
            background: 'linear-gradient(135deg, hsl(0, 84%, 60%) 0%, hsl(0, 84%, 75%) 100%)',
            filter: 'blur(50px)',
            opacity: 0.18,
          }}
          animate={{
            y: [0, 15, 0],
            x: [0, -10, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 6,
          }}
        />
      </div>
    );
  }

  // Section variant - still vibrant but smaller
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.div
        className="absolute -top-10 -right-10 w-48 h-48 rounded-full"
        style={{
          background: 'linear-gradient(135deg, hsl(217, 91%, 53%) 0%, hsl(142, 71%, 45%) 100%)',
          filter: 'blur(50px)',
          opacity: 0.18,
        }}
        animate={{
          y: [0, -12, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-0 left-1/4 w-32 h-32 rounded-full"
        style={{
          background: 'linear-gradient(135deg, hsl(45, 93%, 47%) 0%, hsl(0, 84%, 60%) 100%)',
          filter: 'blur(40px)',
          opacity: 0.15,
        }}
        animate={{
          y: [0, 10, 0],
          scale: [1, 0.95, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3,
        }}
      />
    </div>
  );
}
