import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';

import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { DepoimentosCarousel } from '@/components/shared/DepoimentosCarousel';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CTASection } from '@/components/shared/CTASection';
import { GaleriaPreview } from '@/components/shared/GaleriaPreview';
import { WaveDivider } from '@/components/shared/WaveDivider';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Heart, Sparkles, Baby, Shield, Music, Clock } from 'lucide-react';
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
import bercarioBebeDesenho from '@/assets/escola/bercario-bebe-desenho.jpg';
import bercarioBebeTapete from '@/assets/escola/bercario-bebe-tapete.jpg';
import bercarioBrincadeiraChao from '@/assets/escola/bercario-brincadeira-chao.jpg';

// Imagens para o Hero Carousel do Berçário
const heroBercarioImages = [
  { src: bercarioBebeTapete, alt: 'Bebê sorrindo no tapete verde do berçário' },
  { src: bercarioPiscinaBolinhas, alt: 'Bebê brincando na piscina de bolinhas coloridas' },
  { src: bercarioMotor, alt: 'Bebê em atividade de coordenação motora' },
  { src: bercarioBebeDesenho, alt: 'Bebê desenhando com canetinha no pátio' },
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

const momentosBercario = [
  { emoji: '🌅', title: 'Acolhimento', description: 'Recepção carinhosa e café da manhã nutritivo para começar o dia com segurança.' },
  { emoji: '🎵', title: 'Circle Time', description: 'Músicas, histórias e interações em inglês de forma lúdica.' },
  { emoji: '🎨', title: 'Estimulação Sensorial', description: 'Texturas, cores e materiais que despertam a curiosidade e os sentidos.' },
  { emoji: '🤸', title: 'Coordenação Motora', description: 'Brincadeiras que desenvolvem equilíbrio, força e habilidades motoras.' },
  { emoji: '🍽️', title: 'Alimentação Balanceada', description: 'Refeições nutritivas com cardápio elaborado por nutricionista.' },
  { emoji: '😴', title: 'Descanso', description: 'Momento de soninho com música ambiente, respeitando o ritmo de cada bebê.' },
  { emoji: '🧩', title: 'Exploração Livre', description: 'Brincadeiras dirigidas e livres que estimulam a autonomia e a descoberta.' },
  { emoji: '🎶', title: 'Música e Arte', description: 'Atividades artísticas e musicais que desenvolvem expressão e criatividade.' },
];

const diferenciaisBercario = [
  { icon: Baby, title: 'Proporção cuidador/bebê ideal', description: 'Máximo de 4 bebês por educador, garantindo atenção integral e cuidado individualizado para cada criança.' },
  { icon: Heart, title: 'Adaptação acolhedora', description: 'Processo gradual e respeitoso, com participação ativa da família. Cada bebê tem seu tempo, e nós respeitamos.' },
  { icon: Sparkles, title: 'Estimulação bilíngue desde cedo', description: 'Músicas, histórias e comandos em inglês desde o primeiro dia no Baby 2. O cérebro da criança absorve naturalmente.' },
  { icon: Shield, title: 'Ambiente 100% seguro', description: 'Espaço projetado para bebês: piso laminado, móveis sem quinas, monitoramento constante e higienização rigorosa.' },
  { icon: Music, title: 'Musicalização e movimento', description: 'Estímulos sensoriais que desenvolvem coordenação, ritmo e linguagem de forma lúdica e prazerosa.' },
  { icon: Clock, title: 'Acompanhamento semanal', description: 'Fotos semanais, resumo de atividades às sextas e acesso ao vivo às câmeras. Você acompanha o dia a dia do seu bebê.' },
];

const faqBercario = [
  {
    question: 'A partir de que idade vocês recebem as crianças no berçário?',
    answer: 'Nosso berçário atende a turma Baby 2, para crianças de 1 ano e 3 meses a 2 anos. Não temos turma para bebês com menos de 1 ano e 3 meses. Estrutura e equipe são preparadas para cuidar dos pequenos com toda segurança e carinho que essa fase exige.',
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
    answer: 'Enviamos fotos semanais e um resumo das atividades às sextas-feiras. Os pais também têm acesso ao vivo às câmeras da escola. Reuniões individuais acontecem periodicamente.',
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
          content="Berçário bilíngue em Santo André: turma Baby 2, de 1 ano e 3 meses a 2 anos. Cuidado integral, estimulação bilíngue e ambiente seguro. Agende sua visita!" 
        />
        <meta name="keywords" content="berçário bilíngue Santo André, berçário em Santo André, creche bilíngue, maternal bilíngue, baby class" />
        <link rel="canonical" href="https://www.growupescola.com.br/bercario" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Berçário Bilíngue em Santo André | Grow Up" />
        <meta property="og:description" content="Berçário com imersão em inglês na turma Baby 2, de 1 ano e 3 meses a 2 anos. Cuidado individualizado, estimulação sensorial e equipe especializada." />
        <meta property="og:url" content="https://www.growupescola.com.br/bercario" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.com.br/og-image.jpg" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Berçário Bilíngue em Santo André | Grow Up" />
        <meta name="twitter:description" content="Berçário com imersão em inglês na turma Baby 2, de 1 ano e 3 meses a 2 anos. Cuidado individualizado e equipe especializada." />
        <meta name="twitter:image" content="https://growupescola.com.br/og-image.jpg" />
      </Helmet>

      

      <Hero
        variant="ciclo"
        badge="Berçário · 1 ano e 3 meses a 2 anos"
        headline={
          <>
            <span className="text-brand-green">Baby Bilíngue:</span> cuidado <span className="text-brand-yellow">integral</span> a partir de 1 ano e 3 meses
          </>
        }
        subheadline="Ambiente seguro e acolhedor onde seu bebê recebe estimulação bilíngue natural, cuidado individualizado e atenção de uma equipe especializada em primeira infância."
        ctaText="Agendar Visita ao Berçário"
        ctaHref="/contato?etapa=baby"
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
                  <span>Fotos semanais e resumo de atividades às sextas</span>
                </li>
              </ul>
              <div className="mt-8">
                <Link to="/contato?etapa=baby" className="btn-cta-primary inline-flex items-center gap-2">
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
              Momentos equilibrados entre estímulos, brincadeiras e descanso, sempre respeitando o ritmo de cada bebê.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {momentosBercario.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border bg-card p-6 shadow-card"
              >
                <span className="text-3xl">{item.emoji}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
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
      <GaleriaPreview title="Nosso espaço de Berçário" images={galeriaBercario} uniformGrid />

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
        ctaHref="/contato?etapa=baby" 
        headline="Quer conhecer nosso Berçário pessoalmente?"
        subheadline="Agende uma visita e veja de perto o ambiente onde seu bebê vai crescer com cuidado, carinho e estímulos bilíngues."
        ctaText="Agendar Visita"
      />
    </Layout>
  );
}
