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
          className="absolute -top-20 -right-20 w-72 h-72 md:w-96 md:h-96 rounded-full opacity-15"
          style={{
            background: 'linear-gradient(135deg, hsl(217, 60%, 41%) 0%, hsl(200, 66%, 49%) 100%)',
            filter: 'blur(60px)',
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 15, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Medium sky blob - center left */}
        <motion.div
          className="absolute top-1/3 -left-16 w-48 h-48 md:w-64 md:h-64 rounded-full opacity-12"
          style={{
            background: 'linear-gradient(135deg, hsl(200, 66%, 49%) 0%, hsl(197, 59%, 92%) 100%)',
            filter: 'blur(50px)',
          }}
          animate={{
            y: [0, 25, 0],
            x: [0, -10, 0],
            scale: [1, 0.95, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
        />
        
        {/* Small yellow blob - bottom center */}
        <motion.div
          className="absolute bottom-10 left-1/3 w-32 h-32 md:w-48 md:h-48 rounded-full opacity-18"
          style={{
            background: 'linear-gradient(135deg, hsl(47, 91%, 59%) 0%, hsl(47, 75%, 94%) 100%)',
            filter: 'blur(40px)',
          }}
          animate={{
            y: [0, -15, 0],
            x: [0, 20, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 4,
          }}
        />
      </div>
    );
  }

  // Section variant - more subtle
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.div
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10"
        style={{
          background: 'linear-gradient(135deg, hsl(217, 60%, 41%) 0%, hsl(200, 66%, 49%) 100%)',
          filter: 'blur(40px)',
        }}
        animate={{
          y: [0, -10, 0],
          scale: [1, 1.03, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}
