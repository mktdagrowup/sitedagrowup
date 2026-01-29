import { Layout } from '@/components/layout/Layout';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { MultiStepForm } from '@/components/shared/MultiStepForm';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Endereço',
    value: '[Endereço completo]\n[Cidade/Região] - [Estado]',
    href: '[Link Google Maps]',
  },
  {
    icon: Phone,
    label: 'Telefone',
    value: '[Telefone]',
    href: 'tel:[Telefone]',
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: '[Email]',
    href: 'mailto:[Email]',
  },
  {
    icon: Clock,
    label: 'Horário',
    value: 'Segunda a Sexta\n[Horário de funcionamento]',
  },
];

export default function Contato() {
  return (
    <Layout>
      <Breadcrumbs items={[{ label: 'Contato' }]} />

      {/* Hero com Form */}
      <section className="section-padding bg-gradient-to-br from-primary/5 via-background to-secondary">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="badge-primary">[Agende sua Visita]</span>
              <h1 className="heading-display mt-4">[Venha conhecer a Grow Up]</h1>
              <p className="mt-4 text-lg text-muted-foreground">
                [Parágrafo placeholder - convite para visita, como funciona o tour, o que esperar]
              </p>

              {/* Contact Info */}
              <div className="mt-8 space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <info.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="whitespace-pre-line text-muted-foreground hover:text-primary"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="whitespace-pre-line text-muted-foreground">{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <MultiStepForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="bg-muted">
        <div className="aspect-[21/9] w-full">
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            [Google Maps Embed - Localização da Escola]
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQAccordion
        title="[Dúvidas sobre a visita]"
        subtitle="[Perguntas frequentes sobre agendamento e processo de matrícula]"
        maxItems={4}
      />
    </Layout>
  );
}
