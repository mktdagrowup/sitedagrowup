import { motion } from 'framer-motion';
import { Award, Users, Calendar, Star } from 'lucide-react';
import { WaveDivider } from './WaveDivider';

const trustItems = [
  {
    icon: Calendar,
    number: '10+',
    label: 'Anos de experiência',
    pillColor: 'trust-pill-blue',
    numberColor: 'trust-number-blue',
    iconColor: 'text-brand-blue',
  },
  {
    icon: Users,
    number: '500+',
    label: 'Famílias atendidas',
    pillColor: 'trust-pill-green',
    numberColor: 'trust-number-green',
    iconColor: 'text-brand-green',
  },
  {
    icon: Star,
    number: '4.9',
    label: 'Avaliação Google',
    pillColor: 'trust-pill-yellow',
    numberColor: 'trust-number-yellow',
    iconColor: 'text-brand-yellow',
  },
  {
    icon: Award,
    number: '100%',
    label: 'Aprovação Cambridge',
    pillColor: 'trust-pill-sky',
    numberColor: 'trust-number-red',
    iconColor: 'text-brand-red',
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
      <section className="bg-card py-10">
        <div className="container-custom">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {items.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`trust-pill ${item.pillColor} cursor-default`}
              >
                <item.icon className={`h-7 w-7 ${item.iconColor}`} />
                <span className={`trust-number ${item.numberColor}`}>{item.number}</span>
                <span className="trust-label">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
