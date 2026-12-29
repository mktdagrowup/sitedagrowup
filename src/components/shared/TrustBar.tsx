import { motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar, MessagesSquare, Star, Users } from 'lucide-react';
import { WaveDivider } from './WaveDivider';

const trustItems = [
  {
    icon: Calendar,
    number: '9',
    label: 'Anos de história',
    pillColor: 'trust-pill-blue',
    numberColor: 'trust-number-blue',
    iconColor: 'text-brand-blue',
  },
  {
    icon: Users,
    number: '400+',
    label: 'Famílias atendidas',
    pillColor: 'trust-pill-green',
    numberColor: 'trust-number-green',
    iconColor: 'text-brand-green',
  },
  {
    icon: MessagesSquare,
    number: '80%',
    label: 'Do dia em inglês no Kids',
    pillColor: 'trust-pill-yellow',
    numberColor: 'trust-number-yellow',
    iconColor: 'text-brand-yellow',
  },
  {
    icon: Star,
    number: '4,9',
    label: 'Avaliação no Google',
    pillColor: 'trust-pill-sky',
    numberColor: 'trust-number-red',
    iconColor: 'text-brand-red',
  },
  {
    icon: BadgeCheck,
    number: 'OEBi',
    label: 'Escola na lista da organização',
    pillColor: 'trust-pill-blue',
    numberColor: 'trust-number-blue',
    iconColor: 'text-brand-blue',
  },
  {
    icon: Award,
    number: 'Cambridge',
    label: 'Preparação a partir do 3º ano',
    pillColor: 'trust-pill-green',
    numberColor: 'trust-number-green',
    iconColor: 'text-brand-green',
  },
];

interface TrustBarProps {
  items?: typeof trustItems;
  showWaves?: boolean;
}

export function TrustBar({ items = trustItems, showWaves = true }: TrustBarProps) {
  return (
    <>
      {showWaves && <WaveDivider color="white" />}
      <section className="bg-card py-6 md:py-10">
        <div className="container-custom">
          {/* Mobile: 2x2 grid, Desktop: 3 columns */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {items.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`trust-pill ${item.pillColor} cursor-default px-3 py-3 md:px-6 md:py-4`}
              >
                <item.icon className={`h-5 w-5 md:h-7 md:w-7 ${item.iconColor}`} />
                <span className={`trust-number text-2xl md:text-3xl ${item.numberColor}`}>{item.number}</span>
                <span className="trust-label text-xs md:text-sm">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
