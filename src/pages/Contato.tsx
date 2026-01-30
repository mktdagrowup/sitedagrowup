import { Layout } from '@/components/layout/Layout';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { MultiStepForm } from '@/components/shared/MultiStepForm';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { WaveDivider } from '@/components/shared/WaveDivider';
import { FloatingBlobs } from '@/components/shared/FloatingBlobs';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Endereço',
    value: 'R. Japão, 1058 – Jd. Santo Antônio\nSanto André – SP',
    href: 'https://maps.google.com/?q=R.+Japão,+1058+Jd.+Santo+Antônio+Santo+André+SP',
  },
  {
    icon: Phone,
    label: 'Telefone',
    value: '(11) 4996-1437',
    href: 'tel:+551149961437',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '(11) 93946-6440',
    href: 'https://wa.me/5511939466440?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20agendar%20uma%20visita%20%C3%A0%20Grow%20Up%20-%20Bilingual%20School.',
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: 'contato@growupescola.com.br',
    href: 'mailto:contato@growupescola.com.br',
  },
  {
    icon: Clock,
    label: 'Horário de Atendimento',
    value: 'Segunda a Sexta\n6h30 às 19h',
  },
];

const faqContato = [
  {
    question: 'Como funciona a visita à escola?',
    answer: 'A visita é guiada por nossa coordenação e dura cerca de 40 minutos. Você conhecerá toda a estrutura, entenderá nossa metodologia e poderá tirar todas as suas dúvidas. Agendamos em horário conveniente para sua família.',
  },
  {
    question: 'Posso levar meu filho na visita?',
    answer: 'Sim! Inclusive recomendamos. Assim você pode observar a reação dele aos espaços e à equipe. Em alguns casos, proporcionamos uma experiência rápida de interação com a turma.',
  },
  {
    question: 'Quanto tempo demora para receber retorno após o contato?',
    answer: 'Nossa equipe retorna em até 24 horas úteis, geralmente pelo WhatsApp. Se a urgência for maior, você pode ligar diretamente no nosso telefone.',
  },
  {
    question: 'Vocês atendem aos sábados?',
    answer: 'O atendimento presencial acontece de segunda a sexta. Eventualmente, realizamos eventos e visitas especiais aos sábados, divulgados em nossas redes sociais.',
  },
  {
    question: 'Qual documentação preciso levar na visita?',
    answer: 'Para a visita, não é necessário nenhum documento. Se decidir fazer a matrícula, informaremos toda a documentação necessária.',
  },
  {
    question: 'A visita é gratuita?',
    answer: 'Sim, a visita é totalmente gratuita e sem compromisso. Queremos que você conheça a escola com calma antes de tomar qualquer decisão.',
  },
  {
    question: 'Vocês têm vagas disponíveis para este ano?',
    answer: 'A disponibilidade varia por turma e período. Entre em contato para verificarmos as vagas para a idade e série do seu filho.',
  },
  {
    question: 'Quais formas de pagamento vocês aceitam?',
    answer: 'Aceitamos boleto bancário, transferência, PIX e cartão de crédito (com parcelamento). Detalhes sobre valores e condições são apresentados na visita.',
  },
];

export default function Contato() {
  return (
    <Layout>
      <Helmet>
        <title>Agendar Visita | Grow Up Escola Bilíngue em Santo André</title>
        <meta 
          name="description" 
          content="Agende uma visita gratuita à Grow Up Escola Bilíngue em Santo André. Conheça nossa estrutura, metodologia e equipe. Vagas abertas!" 
        />
        <meta name="keywords" content="agendar visita escola bilíngue, tour escola Santo André, matrícula escola bilíngue, contato grow up" />
        <link rel="canonical" href="https://www.growupescola.com.br/contato" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Agendar Visita Gratuita | Grow Up Escola Bilíngue" />
        <meta property="og:description" content="Agende uma visita gratuita e conheça a Grow Up pessoalmente. Estrutura completa, metodologia bilíngue e vagas abertas em Santo André." />
        <meta property="og:url" content="https://www.growupescola.com.br/contato" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.lovable.app/og-image.jpg" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Agendar Visita Gratuita | Grow Up Escola Bilíngue" />
        <meta name="twitter:description" content="Visita gratuita à Grow Up. Conheça nossa metodologia bilíngue e estrutura em Santo André." />
        <meta name="twitter:image" content="https://growupescola.lovable.app/og-image.jpg" />
      </Helmet>

      <Breadcrumbs items={[{ label: 'Agendar Visita' }]} />

      {/* Hero com Form */}
      <section className="relative section-padding hero-gradient overflow-hidden">
        <FloatingBlobs variant="hero" />
        <div className="container-custom relative z-10 pt-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="badge-primary">Vagas Abertas</span>
              <h1 className="heading-display mt-4">
                Agende sua <span className="text-brand-green">visita</span> <span className="text-brand-blue">gratuita</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Venha conhecer a Grow Up pessoalmente. Nossa equipe vai apresentar 
                a estrutura, explicar a metodologia e responder todas as suas dúvidas. 
                A visita dura cerca de 40 minutos e você pode trazer seu filho.
              </p>

              {/* Contact Info */}
              <div className="mt-8 space-y-5">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-brand-blue/15">
                      <info.icon className="h-5 w-5 text-brand-blue" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="whitespace-pre-line text-muted-foreground hover:text-primary transition-colors"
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

              {/* WhatsApp direto */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mt-8"
              >
                <a
                  href="https://wa.me/5511939466440?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20agendar%20uma%20visita%20%C3%A0%20Grow%20Up%20-%20Bilingual%20School."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#128C7E] hover:scale-105"
                >
                  <MessageCircle className="h-5 w-5" />
                  Falar pelo WhatsApp
                </a>
              </motion.div>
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
      <WaveDivider color="white" />
      <section className="bg-card">
        <div className="aspect-[21/9] w-full bg-muted">
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            [Google Maps Embed - R. Japão, 1058 – Jd. Santo Antônio – Santo André – SP]
          </div>
        </div>
      </section>

      {/* Bairros Atendidos */}
      <section className="section-padding bg-card">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="heading-section">Atendemos toda a <span className="text-brand-blue">região</span> de <span className="text-brand-green">Santo André</span></h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Recebemos famílias de diversos bairros, incluindo Jd. Santo Antônio, Vila Assunção, 
              Campestre, Jd. Bela Vista, Centro e região do ABC. Nossa localização 
              oferece fácil acesso e estacionamento para os pais.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <FAQAccordion
        title="Dúvidas sobre a visita e matrícula"
        subtitle="Respondemos as perguntas mais comuns de famílias interessadas"
        items={faqContato}
        showWaves
      />
    </Layout>
  );
}
