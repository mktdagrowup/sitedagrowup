import { Layout } from '@/components/layout/Layout';

import { SchoolMap, COMO_CHEGAR_URL } from '@/components/shared/SchoolMap';
import { VisitForm } from '@/components/shared/VisitForm';
import { VisitSteps } from '@/components/shared/VisitSteps';
import { useWhatsAppMenu } from '@/contexts/WhatsAppMenuContext';
import { Etapa } from '@/lib/whatsapp';
import { useSearchParams } from 'react-router-dom';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { perguntaMatricula, perguntaValores } from '@/components/shared/RespostasMatricula';
import { WaveDivider } from '@/components/shared/WaveDivider';
import { FloatingBlobs } from '@/components/shared/FloatingBlobs';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from 'lucide-react';

const contactInfo: {
  icon: typeof MapPin;
  label: string;
  value: string;
  href?: string;
  abreMenuWhatsApp?: boolean;
}[] = [
  {
    icon: MapPin,
    label: 'Endereço',
    value: 'R. Japão, 1058 – Jd. Santo Antônio\nSanto André – SP',
    href: COMO_CHEGAR_URL,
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
    value: '(11) 97866-3957',
    abreMenuWhatsApp: true,
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: 'contato@growupescola.com.br',
    href: 'mailto:contato@growupescola.com.br',
  },
  {
    icon: Clock,
    label: 'Horário',
    value: 'Segunda a sexta, das 6h30 às 19h\nPeríodo integral: 7h às 19h',
  },
];

const faqContato = [
  perguntaValores,
  perguntaMatricula,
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
    answer: 'Aceitamos boleto bancário, transferência, PIX e cartão de crédito (com parcelamento).',
  },
];

export default function Contato() {
  const { openMenu } = useWhatsAppMenu();
  const [params] = useSearchParams();
  const etapaUrl = params.get('etapa');
  const etapa = etapaUrl === 'baby' || etapaUrl === 'kids' || etapaUrl === 'grade' ? (etapaUrl as Etapa) : undefined;

  return (
    <Layout>
      <Helmet>
        <title>Agendar Visita | Grow Up Escola Bilíngue em Santo André</title>
        <meta 
          name="description" 
          content="Agende uma visita gratuita à Grow Up Escola Bilíngue em Santo André. Conheça nossa estrutura, metodologia e equipe. Matrículas 2027 abertas." 
        />
        <meta name="keywords" content="agendar visita escola bilíngue, tour escola Santo André, matrícula escola bilíngue, contato grow up" />
        <link rel="canonical" href="https://www.growupescola.com.br/contato" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Agendar Visita Gratuita | Grow Up Escola Bilíngue" />
        <meta property="og:description" content="Agende uma visita gratuita e conheça a Grow Up pessoalmente. Estrutura completa, metodologia bilíngue e matrículas 2027 abertas em Santo André." />
        <meta property="og:url" content="https://www.growupescola.com.br/contato" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.com.br/og-image.jpg" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Agendar Visita Gratuita | Grow Up Escola Bilíngue" />
        <meta name="twitter:description" content="Visita gratuita à Grow Up. Conheça nossa metodologia bilíngue e estrutura em Santo André." />
        <meta name="twitter:image" content="https://growupescola.com.br/og-image.jpg" />
      </Helmet>

      {/* Hero com Form */}
      <section className="relative pt-28 pb-8 lg:pb-12 hero-gradient overflow-hidden">
        <FloatingBlobs variant="hero" />
        <div className="container-custom relative z-10 pt-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="badge-primary">Matrículas 2027 abertas</span>
              <h1 className="heading-display mt-4">
                Venha conhecer a <span className="text-brand-blue">Grow Up</span> <span className="text-brand-green">de perto</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Conheça os espaços, converse com a equipe e tire suas dúvidas com calma. A visita
                é gratuita, dura cerca de 40 minutos e seu filho pode vir junto.
              </p>

              <div className="mt-8">
                <VisitSteps />
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-start-2 lg:row-span-2 lg:row-start-1"
            >
              <div className="rounded-3xl border bg-card p-5 shadow-card md:p-8">
                <h2 className="mb-5 font-display text-2xl font-bold">Agende sua visita</h2>
                <VisitForm key={etapa} etapa={etapa} />
              </div>
            </motion.div>

            <div className="lg:col-start-1 lg:row-start-2">
              {/* Contact Info */}
              <div className="space-y-5">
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
                      {info.abreMenuWhatsApp ? (
                        <button type="button" onClick={openMenu} className="text-muted-foreground hover:text-primary transition-colors">
                          {info.value}
                        </button>
                      ) : info.href ? (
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
                <button
                  type="button"
                  onClick={openMenu}
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#128C7E] hover:scale-105"
                >
                  <MessageCircle className="h-5 w-5" />
                  Falar pelo WhatsApp
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <WaveDivider color="white" />
      <section className="bg-card">
        <div className="h-[320px] w-full bg-muted md:h-[420px]">
          <SchoolMap />
        </div>
        <div className="container-custom flex flex-col items-center gap-4 py-6 text-center md:flex-row md:justify-between md:text-left">
          <p className="font-medium text-foreground">R. Japão, 1058 – Jd. Santo Antônio, Santo André – SP</p>
          <a
            href={COMO_CHEGAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta-secondary inline-flex items-center gap-2"
          >
            <Navigation className="h-4 w-4" />
            Como chegar
          </a>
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
