import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface FAQItem {
  question: string;
  answer: string;
}

const defaultFAQItems: FAQItem[] = [
  {
    question: '[Pergunta 1 - placeholder sobre matrícula]',
    answer: '[Resposta placeholder sobre processo de matrícula, documentos necessários, prazos]',
  },
  {
    question: '[Pergunta 2 - placeholder sobre metodologia bilíngue]',
    answer: '[Resposta placeholder sobre como funciona a imersão bilíngue, carga horária em inglês]',
  },
  {
    question: '[Pergunta 3 - placeholder sobre horários]',
    answer: '[Resposta placeholder sobre horários de funcionamento, período integral, meio período]',
  },
  {
    question: '[Pergunta 4 - placeholder sobre alimentação]',
    answer: '[Resposta placeholder sobre cardápio, nutricionista, alergias alimentares]',
  },
  {
    question: '[Pergunta 5 - placeholder sobre adaptação]',
    answer: '[Resposta placeholder sobre período de adaptação, acompanhamento]',
  },
  {
    question: '[Pergunta 6 - placeholder sobre segurança]',
    answer: '[Resposta placeholder sobre protocolos de segurança, monitoramento]',
  },
  {
    question: '[Pergunta 7 - placeholder sobre comunicação com pais]',
    answer: '[Resposta placeholder sobre agenda digital, reuniões, relatórios]',
  },
  {
    question: '[Pergunta 8 - placeholder sobre valores]',
    answer: '[Resposta placeholder sobre investimento, formas de pagamento, descontos]',
  },
];

interface FAQAccordionProps {
  title?: string;
  subtitle?: string;
  items?: FAQItem[];
  maxItems?: number;
}

export function FAQAccordion({
  title = '[Perguntas Frequentes]',
  subtitle,
  items = defaultFAQItems,
  maxItems,
}: FAQAccordionProps) {
  const displayItems = maxItems ? items.slice(0, maxItems) : items;

  return (
    <section className="section-padding bg-secondary/20">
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
                className="rounded-xl border bg-card px-6 data-[state=open]:shadow-sm"
              >
                <AccordionTrigger className="text-left font-display text-lg font-medium hover:no-underline py-5">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
