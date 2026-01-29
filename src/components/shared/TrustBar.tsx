import { motion } from 'framer-motion';
import { Award, Users, Calendar, Star } from 'lucide-react';

const trustItems = [
  {
    icon: Calendar,
    number: '[X]',
    label: 'Anos de experiência',
  },
  {
    icon: Users,
    number: '[X]+',
    label: 'Famílias atendidas',
  },
  {
    icon: Star,
    number: '[X.X]',
    label: 'Avaliação Google',
  },
  {
    icon: Award,
    number: '[X]%',
    label: 'Fluência em inglês',
  },
];

interface TrustBarProps {
  items?: typeof trustItems;
}

export function TrustBar({ items = trustItems }: TrustBarProps) {
  return (
    <section className="border-y bg-card">
      <div className="container-custom py-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {items.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="trust-item"
            >
              <item.icon className="mb-2 h-6 w-6 text-primary" />
              <span className="trust-number">{item.number}</span>
              <span className="trust-label">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
