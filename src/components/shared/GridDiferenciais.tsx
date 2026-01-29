import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon, BookOpen, Globe, Heart, Shield, Users, Sparkles } from 'lucide-react';
import { WaveDivider } from './WaveDivider';

interface DiferencialItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const defaultItems: DiferencialItem[] = [
  {
    icon: Globe,
    title: 'Imersão Bilíngue',
    description: 'Inglês presente em todas as atividades do dia, não apenas em aulas isoladas.',
  },
  {
    icon: BookOpen,
    title: 'Currículo Completo',
    description: '100% alinhado à BNCC, integrado com metodologias internacionais de ensino.',
  },
  {
    icon: Heart,
    title: 'Acolhimento',
    description: 'Adaptação gradual e comunicação constante com as famílias.',
  },
  {
    icon: Shield,
    title: 'Segurança Total',
    description: 'Monitoramento 24h, acesso biométrico e equipe treinada.',
  },
  {
    icon: Users,
    title: 'Turmas Reduzidas',
    description: 'Atenção individualizada e acompanhamento próximo de cada criança.',
  },
  {
    icon: Sparkles,
    title: 'Desenvolvimento Integral',
    description: 'Música, arte, movimento e tecnologia para formação completa.',
  },
];

// Cycle through brand colors for icons
const iconColors = [
  { bg: 'bg-brand-blue/15', text: 'text-brand-blue', hoverBg: 'group-hover:bg-brand-blue' },
  { bg: 'bg-brand-green/15', text: 'text-brand-green', hoverBg: 'group-hover:bg-brand-green' },
  { bg: 'bg-brand-yellow/15', text: 'text-brand-yellow', hoverBg: 'group-hover:bg-brand-yellow' },
  { bg: 'bg-brand-red/15', text: 'text-brand-red', hoverBg: 'group-hover:bg-brand-red' },
];

// Cycle through tint colors for alternation
const tintColors = [
  'section-blue',
  'section-green',
  'section-yellow',
  'section-sky',
];

interface GridDiferenciaisProps {
  title?: string | ReactNode;
  subtitle?: string;
  items?: DiferencialItem[];
  columns?: 2 | 3 | 4 | 6;
  showWaves?: boolean;
}

export function GridDiferenciais({
  title = 'Nossos Diferenciais',
  subtitle,
  items = defaultItems,
  columns = 3,
  showWaves = false,
}: GridDiferenciaisProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
    6: 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
  };

  return (
    <>
      {showWaves && <WaveDivider color="white" />}
      <section className="section-padding bg-card">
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
            {items.map((item, index) => {
              const colorSet = iconColors[index % iconColors.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`group rounded-2xl border p-6 transition-all ${tintColors[index % tintColors.length]} hover:shadow-card`}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${colorSet.bg} ${colorSet.text} transition-all ${colorSet.hoverBg} group-hover:text-white group-hover:scale-110 group-hover:rotate-3`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
