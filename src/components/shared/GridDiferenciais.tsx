import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon, BookOpen, Globe, Heart, Shield, Users, Sparkles } from 'lucide-react';

interface DiferencialItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const defaultItems: DiferencialItem[] = [
  {
    icon: Globe,
    title: '[Diferencial 1]',
    description: '[Descrição do diferencial - placeholder para texto sobre imersão bilíngue]',
  },
  {
    icon: BookOpen,
    title: '[Diferencial 2]',
    description: '[Descrição do diferencial - placeholder para texto sobre metodologia]',
  },
  {
    icon: Heart,
    title: '[Diferencial 3]',
    description: '[Descrição do diferencial - placeholder para texto sobre acolhimento]',
  },
  {
    icon: Shield,
    title: '[Diferencial 4]',
    description: '[Descrição do diferencial - placeholder para texto sobre segurança]',
  },
  {
    icon: Users,
    title: '[Diferencial 5]',
    description: '[Descrição do diferencial - placeholder para texto sobre equipe]',
  },
  {
    icon: Sparkles,
    title: '[Diferencial 6]',
    description: '[Descrição do diferencial - placeholder para texto sobre atividades]',
  },
];

interface GridDiferenciaisProps {
  title?: string;
  subtitle?: string;
  items?: DiferencialItem[];
  columns?: 2 | 3 | 4 | 6;
}

export function GridDiferenciais({
  title = '[Título da Seção]',
  subtitle,
  items = defaultItems,
  columns = 3,
}: GridDiferenciaisProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
    6: 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
  };

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="heading-section">{title}</h2>
          {subtitle && (
            <p className="mt-4 text-muted-foreground">{subtitle}</p>
          )}
        </motion.div>

        <div className={`mt-12 grid gap-6 ${gridCols[columns]}`}>
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-xl border bg-card p-6 transition-colors hover:border-primary/20 hover:bg-secondary/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
