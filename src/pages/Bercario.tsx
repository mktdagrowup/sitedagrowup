import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { DepoimentosCarousel } from '@/components/shared/DepoimentosCarousel';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CTASection } from '@/components/shared/CTASection';
import { GaleriaPreview } from '@/components/shared/GaleriaPreview';
import { WaveDivider } from '@/components/shared/WaveDivider';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Clock, Heart, Sparkles, Baby, Shield, Music } from 'lucide-react';
import { Link } from 'react-router-dom';

// Imagens do berçário - estrutura
import bercarioSala from '@/assets/escola/bercario-sala-01.jpg';
import bercarioSensorial from '@/assets/escola/bercario-sensorial.jpg';

// Imagens do berçário - atividades com bebês
import bercarioPiscinaBolinhas from '@/assets/escola/bercario-piscina-bolinhas.jpg';
import bercarioPinturaAzul from '@/assets/escola/bercario-pintura-azul.jpg';
import bercarioEspelho from '@/assets/escola/bercario-espelho.jpg';
import bercarioAtividadeColetiva from '@/assets/escola/bercario-atividade-coletiva.jpg';
import bercarioProfessora from '@/assets/escola/bercario-professora.jpg';
import bercarioAranha from '@/assets/escola/bercario-aranha.jpg';
import bercarioMotor from '@/assets/escola/bercario-motor.jpg';
import bercarioPinturaGrupo from '@/assets/escola/bercario-pintura-grupo.jpg';
import bercarioBebeTapete from '@/assets/escola/bercario-bebe-tapete.jpg';
import bercarioBrincadeiraChao from '@/assets/escola/bercario-brincadeira-chao.jpg';

// Imagens para o Hero Carousel do Berçário
const heroBercarioImages = [
  { src: bercarioBebeTapete, alt: 'Bebê sorrindo no tapete verde do berçário' },
  { src: bercarioPiscinaBolinhas, alt: 'Bebê brincando na piscina de bolinhas coloridas' },
  { src: bercarioMotor, alt: 'Bebê em atividade de coordenação motora' },
  { src: bercarioPinturaGrupo, alt: 'Bebês em atividade de pintura em grupo' },
];

// Galeria do berçário - bebês em atividades reais
const galeriaBercario = [
  { src: bercarioBebeTapete, alt: 'Bebê sorrindo no tapete verde do berçário', category: 'acolhimento' },
  { src: bercarioPiscinaBolinhas, alt: 'Bebê brincando na piscina de bolinhas coloridas', category: 'brincadeiras' },
  { src: bercarioAtividadeColetiva, alt: 'Bebês em atividade de pintura coletiva', category: 'atividades' },
  { src: bercarioBrincadeiraChao, alt: 'Crianças pequenas brincando sentadas no chão', category: 'brincadeiras' },
  { src: bercarioPinturaAzul, alt: 'Bebê em atividade sensorial com tinta', category: 'sensorial' },
  { src: bercarioEspelho, alt: 'Bebê explorando espelho com colegas', category: 'exploração' },
];

const rotinaBercario = [
  { time: '07h00', activity: 'Acolhimento e café da manhã' },
  { time: '08h30', activity: 'Circle Time bilíngue: músicas e histórias' },
  { time: '09h30', activity: 'Atividades sensoriais e estimulação motora' },
  { time: '10h30', activity: 'Lanche da manhã' },
  { time: '11h00', activity: 'Exploração livre e brincadeiras dirigidas' },
  { time: '12h00', activity: 'Almoço' },
  { time: '13h00', activity: 'Soninho com música ambiente' },
  { time: '15h00', activity: 'Lanche da tarde e atividades leves' },
  { time: '16h00', activity: 'Música, arte sensorial e despedida' },
];

const diferenciaisBercario = [
  { icon: Baby, title: 'Proporção cuidador/bebê ideal', description: 'Máximo de 4 bebês por educador, garantindo atenção integral e cuidado individualizado para cada criança.' },
  { icon: Heart, title: 'Adaptação acolhedora', description: 'Processo gradual e respeitoso, com participação ativa da família. Cada bebê tem seu tempo, e nós respeitamos.' },
  { icon: Sparkles, title: 'Estimulação bilíngue desde cedo', description: 'Músicas, histórias e comandos em inglês desde os primeiros meses. O cérebro do bebê absorve naturalmente.' },
  { icon: Shield, title: 'Ambiente 100% seguro', description: 'Espaço projetado para bebês: piso emborrachado, móveis sem quinas, monitoramento constante e higienização rigorosa.' },
  { icon: Music, title: 'Musicalização e movimento', description: 'Estímulos sensoriais que desenvolvem coordenação, ritmo e linguagem de forma lúdica e prazerosa.' },
  { icon: Clock, title: 'Comunicação em tempo real', description: 'Relatório diário com fotos, alimentação, sono e atividades. Você acompanha cada momento do seu bebê.' },
];

const faqBercario = [
  {
    question: 'A partir de que idade vocês recebem bebês?',
    answer: 'Recebemos bebês a partir de 4 meses de idade. Nossa estrutura e equipe estão preparadas para cuidar dos pequenos com toda segurança e carinho que essa fase exige.',
  },
  {
    question: 'Como funciona o bilinguismo com bebês tão pequenos?',
    answer: 'Nos primeiros anos, o cérebro está em plena formação e absorve idiomas naturalmente. Usamos músicas, histórias, comandos e interações em inglês ao longo do dia. O bebê não "estuda" – ele ouve e internaliza.',
  },
  {
    question: 'Qual a proporção de cuidadores por bebê?',
    answer: 'Mantemos no máximo 4 bebês por educador, muito abaixo da média do mercado. Isso garante atenção individualizada para alimentação, sono, troca e estimulação.',
  },
  {
    question: 'Como é feita a comunicação com os pais?',
    answer: 'Enviamos relatório diário via aplicativo com informações sobre alimentação, sono, evacuações e atividades, além de fotos dos momentos especiais. Reuniões individuais acontecem periodicamente.',
  },
  {
    question: 'Posso amamentar meu bebê na escola?',
    answer: 'Sim! Temos espaço reservado para amamentação. Mães que desejam continuar amamentando são muito bem-vindas para visitar a escola nos horários combinados.',
  },
  {
    question: 'Como funciona o período de adaptação no berçário?',
    answer: 'A adaptação é gradual e individualizada. Começa com períodos curtos, com a presença de um familiar, e vai aumentando conforme o bebê demonstra segurança. Não temos pressa – cada bebê tem seu ritmo.',
  },
];

export default function Bercario() {
  return (
    <Layout>
      <Helmet>
        <title>Berçário Bilíngue em Santo André | Grow Up Escola Bilíngue</title>
        <meta 
          name="description" 
          content="Berçário bilíngue em Santo André para bebês de 4 meses a 2 anos. Cuidado integral, estimulação bilíngue e ambiente seguro. Agende sua visita!" 
        />
        <meta name="keywords" content="berçário bilíngue Santo André, berçário em Santo André, creche bilíngue, maternal bilíngue, baby class" />
        <link rel="canonical" href="https://www.growupescola.com.br/bercario" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Berçário Bilíngue em Santo André | Grow Up" />
        <meta property="og:description" content="Berçário com imersão em inglês para bebês de 4 meses a 2 anos. Cuidado individualizado, estimulação sensorial e equipe especializada." />
        <meta property="og:url" content="https://www.growupescola.com.br/bercario" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.lovable.app/og-image.jpg" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Berçário Bilíngue em Santo André | Grow Up" />
        <meta name="twitter:description" content="Berçário com imersão em inglês para bebês de 4 meses a 2 anos. Cuidado individualizado e equipe especializada." />
        <meta name="twitter:image" content="https://growupescola.lovable.app/og-image.jpg" />
      </Helmet>

      <Breadcrumbs items={[{ label: 'Berçário' }]} />

      <Hero
        variant="ciclo"
        badge="4 meses a 2 anos"
        headline={
          <>
            <span className="text-brand-green">Berçário Bilíngue:</span> cuidado <span className="text-brand-yellow">integral</span> desde os primeiros meses
          </>
        }
        subheadline="Ambiente seguro e acolhedor onde seu bebê recebe estimulação bilíngue natural, cuidado individualizado e atenção de uma equipe especializada em primeira infância."
        ctaText="Agendar Visita ao Berçário"
        ctaHref="/contato"
        images={heroBercarioImages}
        imageAlt="Bebês em ambiente acolhedor do berçário bilíngue Grow Up"
        accentColor="green"
      />

      {/* Proposta do Berçário */}
      <WaveDivider color="white" />
      <section className="section-padding bg-card">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="heading-section">O melhor <span className="text-brand-red">começo</span> para a vida <span className="text-brand-blue">bilíngue</span></h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Nos primeiros anos de vida, o cérebro do bebê está em plena formação e tem uma 
                capacidade extraordinária de absorver idiomas. Na Grow Up, aproveitamos essa 
                janela de oportunidade com estímulos bilíngues naturais e constantes.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Mas bilinguismo é só parte da história. Nosso berçário oferece cuidado integral: 
                alimentação balanceada, rotina estruturada, estimulação sensorial e motora, 
                tudo em um ambiente projetado especialmente para bebês.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-green flex-shrink-0" />
                  <span>Equipe especializada em primeira infância</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-green flex-shrink-0" />
                  <span>Espaço exclusivo, separado das crianças maiores</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-green flex-shrink-0" />
                  <span>Comunicação diária com fotos e relatórios</span>
                </li>
              </ul>
              <div className="mt-8">
                <Link to="/contato" className="btn-cta-primary inline-flex items-center gap-2">
                  Conhecer o Berçário
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-lg"
            >
              <img 
                src={bercarioSala} 
                alt="Sala do berçário com bercinhos coloridos e equipamentos sensoriais"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rotina */}
      <WaveDivider color="green" />
      <section className="section-padding section-green">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">Um dia no <span className="text-brand-green">Berçário</span> Grow Up</h2>
            <p className="mt-4 text-muted-foreground">
              Rotina estruturada com flexibilidade para respeitar o ritmo de cada bebê. 
              Alimentação, sono e estímulos acontecem de forma natural e acolhedora.
            </p>
          </motion.div>

          <div className="mx-auto max-w-2xl">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-success/30" />
              {rotinaBercario.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="relative flex gap-6 pb-6 last:pb-0"
                >
                  <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-success text-xs font-medium text-success-foreground">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div className="flex-1 pt-1">
                    <span className="text-sm font-bold text-success">{item.time}</span>
                    <p className="mt-1 text-foreground">{item.activity}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais do Ciclo */}
      <WaveDivider color="white" />
      <GridDiferenciais
        title="Por que escolher nosso Berçário"
        subtitle="Estrutura, equipe e metodologia pensadas para os primeiros anos de vida"
        items={diferenciaisBercario}
        columns={3}
      />

      {/* Galeria */}
      <WaveDivider color="white" />
      <GaleriaPreview title="Nosso espaço de Berçário" images={galeriaBercario} />

      {/* Depoimentos Segmentados */}
      <WaveDivider color="blue" />
      <DepoimentosCarousel title="Famílias do Berçário" />

      {/* FAQ Específico */}
      <FAQAccordion
        title="Dúvidas sobre o Berçário"
        subtitle="Perguntas frequentes de pais que estão conhecendo nosso berçário"
        items={faqBercario}
        showWaves
      />

      {/* CTA */}
      <CTASection 
        headline="Quer conhecer nosso Berçário pessoalmente?"
        subheadline="Agende uma visita e veja de perto o ambiente onde seu bebê vai crescer com cuidado, carinho e estímulos bilíngues."
        ctaText="Agendar Visita"
      />
    </Layout>
  );
}
