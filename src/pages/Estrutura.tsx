import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';

import { GridDiferenciais } from '@/components/shared/GridDiferenciais';

import { COMO_CHEGAR_URL, SchoolMap } from '@/components/shared/SchoolMap';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Shield, Camera, Leaf, Utensils, Wifi, Heart, MapPin, Navigation } from 'lucide-react';

// Imagens da escola
import jardimLeitura from '@/assets/escola/jardim-leitura.jpg';
import kidsPonteTrio from '@/assets/escola/kids-ponte-trio.jpg';
import bercarioSala from '@/assets/escola/bercario-sala-01.jpg';
import salaInfantil from '@/assets/escola/sala-infantil.jpg';
import salaFundamental from '@/assets/escola/sala-fundamental-01.jpg';
import refeitorio from '@/assets/escola/refeitorio-almoco.jpg';
import salaAtividades from '@/assets/escola/sala-atividades.jpg';
import infantilLeituraEstante from '@/assets/escola/infantil-leitura-estante.jpg';

const ambientes = [
  { name: 'Salas de Aula', count: '8 fotos', description: 'Espaços amplos e iluminados, mobiliário adequado para cada idade.', imageSrc: salaInfantil },
  { name: 'Playground', count: '6 fotos', description: 'Área externa com brinquedos seguros e piso adequado.', imageSrc: kidsPonteTrio },
  { name: 'Biblioteca Bilíngue', count: '4 fotos', description: 'Acervo em português e inglês para todas as idades.', imageSrc: infantilLeituraEstante },
  { name: 'Refeitório', count: '4 fotos', description: 'Cozinha própria com cardápio elaborado por nutricionista.', imageSrc: refeitorio },
  { name: 'Baby', count: '5 fotos', description: 'Ambiente acolhedor para os primeiros anos de vida.', imageSrc: bercarioSala },
  { name: 'Grade', count: '6 fotos', description: 'Salas equipadas para o ensino bilíngue do 1º ao 5º ano.', imageSrc: salaFundamental },
];

const seguranca = [
  { icon: Camera, title: 'Monitoramento 24 horas', description: 'Câmeras em todos os ambientes com gravação contínua e acesso ao vivo para os pais.' },
  { icon: Shield, title: 'Acesso biométrico', description: 'Entrada e saída de alunos controlada por biometria. Apenas responsáveis autorizados.' },
  { icon: Heart, title: 'Enfermaria equipada', description: 'Espaço para primeiros socorros com profissional treinado disponível em período integral.' },
  { icon: Utensils, title: 'Cozinha própria', description: 'Alimentação preparada diariamente, com cardápio supervisionado por nutricionista.' },
];

export default function Estrutura() {

  return (
    <Layout>
      <Helmet>
        <title>Estrutura da Escola | Grow Up Escola Bilíngue em Santo André</title>
        <meta 
          name="description" 
          content="Conheça a estrutura da Grow Up em Santo André: salas amplas, playground seguro, biblioteca bilíngue e ambientes projetados para o desenvolvimento integral." 
        />
        <meta name="keywords" content="estrutura escola bilíngue Santo André, instalações escola infantil, ambiente escolar seguro, escola com playground" />
        <link rel="canonical" href="https://www.growupescola.com.br/estrutura" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Estrutura da Escola | Grow Up Escola Bilíngue" />
        <meta property="og:description" content="Salas amplas, playground seguro, biblioteca bilíngue e ambientes projetados para o desenvolvimento integral em Santo André." />
        <meta property="og:url" content="https://www.growupescola.com.br/estrutura" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.com.br/og-image.jpg" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Estrutura da Escola | Grow Up Escola Bilíngue" />
        <meta name="twitter:description" content="Conheça nossa estrutura: salas amplas, playground seguro e biblioteca bilíngue em Santo André." />
        <meta name="twitter:image" content="https://growupescola.com.br/og-image.jpg" />
      </Helmet>

      

      <Hero
        variant="page"
        headline={<><span className="text-brand-blue">Estrutura</span> pensada para o <span className="text-brand-green">desenvolvimento</span></>}
        subheadline="Cada ambiente da Grow Up foi projetado para estimular a aprendizagem bilíngue, garantir segurança e proporcionar bem-estar aos nossos alunos."
        ctaText=""
      />

      {/* Visão Geral */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="heading-section"><span className="text-brand-blue">Espaços</span> que <span className="text-brand-yellow">inspiram</span></h2>
              <p className="mt-4 text-muted-foreground">
                Localizada no Jd. Santo Antônio, em Santo André, a Grow Up oferece 
                infraestrutura completa para crianças do Baby ao Grade. 
                Cada espaço foi pensado para a faixa etária que o utiliza.
              </p>
              <p className="mt-4 text-muted-foreground">
                Salas amplas e bem iluminadas com piso laminado, playground seguro, 
                biblioteca bilíngue com acervo diversificado e espaços dedicados 
                para arte, música e tecnologia.
              </p>
              <p className="mt-4 text-muted-foreground">
                Segurança é prioridade: câmeras com acesso ao vivo para os pais, acesso biométrico, 
                equipe treinada e protocolos rigorosos em todas as atividades.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="aspect-video overflow-hidden rounded-2xl bg-muted"
            >
              <img 
                src={jardimLeitura} 
                alt="Roda de leitura com as crianças no jardim da escola"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ambientes - Cards */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">Nossos <span className="text-brand-green">ambientes</span></h2>
            <p className="mt-4 text-muted-foreground">
              Cada espaço projetado para estimular aprendizado, criatividade e bem-estar.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ambientes.map((ambiente, index) => (
              <motion.div
                key={ambiente.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group overflow-hidden rounded-xl border bg-card"
              >
                <div className="aspect-video bg-muted overflow-hidden">
                  {ambiente.imageSrc ? (
                    <img 
                      src={ambiente.imageSrc} 
                      alt={ambiente.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                      [Imagem {ambiente.name}]
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold">{ambiente.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{ambiente.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Segurança */}
      <GridDiferenciais
        title="Segurança e bem-estar"
        subtitle="Protocolos rigorosos para que você tenha tranquilidade"
        items={seguranca}
        columns={4}
      />

      {/* Como chegar */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="heading-section"><span className="text-brand-red">Como</span> <span className="text-brand-blue">chegar</span></h2>
              <p className="mt-4 text-muted-foreground">
                Estamos localizados no Jardim Santo Antônio, em Santo André, com fácil acesso 
                pelo centro da cidade. Contamos com estacionamento para embarque e 
                desembarque dos alunos.
              </p>
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-blue" />
                  <div>
                    <span className="font-semibold text-foreground">Endereço:</span>
                    <p className="text-muted-foreground">R. Japão, 1058 – Jd. Santo Antônio, Santo André – SP</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Navigation className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-green" />
                  <div>
                    <span className="font-semibold text-foreground">Referência:</span>
                    <p className="text-muted-foreground">Próximo ao centro de Santo André</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="aspect-video overflow-hidden rounded-2xl shadow-lg"
            >
              <SchoolMap />
            </motion.div>
          </div>
        </div>
      </section>

    </Layout>
  );
}
