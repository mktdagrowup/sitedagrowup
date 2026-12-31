import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { WaveDivider } from './WaveDivider';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface FAQItem {
  question: string;
  answer: ReactNode;
}

const defaultFAQItems: FAQItem[] = [
  {
    question: 'Como funciona o processo de matrícula?',
    answer: 'Agende uma visita para conhecer a escola. Após a visita, você receberá todas as informações sobre documentos e valores. O processo é simples e nossa equipe acompanha cada etapa.',
  },
  {
    question: 'Como funciona a metodologia bilíngue?',
    answer: 'Utilizamos imersão natural: parte do dia acontece em português e parte em inglês, com professores fluentes. Seu filho vive experiências reais no idioma, tornando o aprendizado natural.',
  },
  {
    question: 'Quais são os horários de funcionamento?',
    answer: 'Funcionamos de segunda a sexta, das 6h30 às 19h. O período integral vai das 7h às 19h, e também há opções de meio período (manhã ou tarde).',
  },
  {
    question: 'Como é a alimentação na escola?',
    answer: 'Cardápio elaborado por nutricionista, preparado na nossa cozinha. Atendemos restrições alimentares e alergias com cuidado especial.',
  },
  {
    question: 'Como funciona o período de adaptação?',
    answer: 'Cada criança tem seu tempo. O processo é gradual, com aumento progressivo do período na escola e comunicação constante com a família.',
  },
  {
    question: 'Qual a formação dos professores?',
    answer: 'Todos os educadores são graduados com formação complementar em educação bilíngue. A equipe passa por capacitação contínua.',
  },
];

interface FAQAccordionProps {
  title?: string;
  subtitle?: string;
  items?: FAQItem[];
  maxItems?: number;
  showWaves?: boolean;
}

export function FAQAccordion({
  title = 'Perguntas Frequentes',
  subtitle,
  items = defaultFAQItems,
  maxItems,
  showWaves = false,
}: FAQAccordionProps) {
  const displayItems = maxItems ? items.slice(0, maxItems) : items;

  return (
    <>
      {showWaves && <WaveDivider color="sky" />}
      <section className="section-padding section-sky">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">{title}</h2>
            {subtitle && (
              <p className="mt-4 text-muted-foreground">{subtitle}</p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto max-w-3xl"
          >
            <Accordion type="single" collapsible className="space-y-4">
              {displayItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="rounded-2xl border bg-card px-6 data-[state=open]:shadow-card transition-shadow"
                >
                  <AccordionTrigger className="text-left font-display text-lg font-semibold hover:no-underline py-5">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>
    </>
  );
}
