import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { WaveDivider } from './WaveDivider';
import cristianeMantenedora from '@/assets/escola/cristiane-mantenedora.webp';

export function FounderSection() {
  return (
    <>
      <WaveDivider color="sky" />
      <section className="section-padding section-sky">
        <div className="container-custom">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <span className="badge-primary mb-4 inline-block">Nossa Visão</span>
            <h2 className="heading-section">
              Uma escola idealizada por uma{' '}
              <span className="text-brand-green">mãe educadora</span>
            </h2>
          </motion.div>

          {/* Content Grid */}
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[3/4] max-w-md mx-auto overflow-hidden rounded-3xl shadow-xl">
                <img
                  src={cristianeMantenedora}
                  alt="Cristiane Alves - Mantenedora e Fundadora da Grow Up"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-brand-yellow/20 blur-2xl" />
              <div className="absolute -top-4 -left-4 h-32 w-32 rounded-full bg-brand-green/20 blur-2xl" />
            </motion.div>

            {/* Quote and Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {/* Quote Icon */}
              <Quote className="h-12 w-12 text-brand-blue/30 mb-4" />

              {/* Testimonial */}
              <blockquote className="space-y-4 text-foreground/90 leading-relaxed">
                <p>
                  Sou a <strong>Cris</strong>, mãe do Gabriel e do Guilherme! Especialista em educação bilíngue, 
                  atuo na área da educação há mais de <strong>20 anos</strong>.
                </p>
                <p>
                  Ao me tornar mãe, decidi tornar meu sonho real: proporcionar uma educação acolhedora 
                  aos meus filhos, que permitisse que fossem crianças, mas que desenvolvessem o desejo 
                  real de aprender. E assim nasceu a <strong className="text-brand-green">Grow Up</strong>!
                </p>
                <p>
                  A Grow Up é uma escola acolhedora, com uma proposta pedagógica diferenciada que 
                  permite que nossas crianças vivam a infância da melhor forma possível. Uma escola 
                  que entende a importância de olhar para cada criança como seres em desenvolvimento, 
                  ofertando oportunidades de aprendizados significativas e engajadoras.
                </p>
                <p className="text-brand-blue font-medium">
                  Deixo meu convite para nos conhecer e se encantar com nosso espaço, nossa equipe 
                  e nossa proposta. Será um prazer recebê-los!
                </p>
              </blockquote>

              {/* Signature */}
              <div className="mt-8 pt-6 border-t border-border">
                <p className="font-display text-xl font-bold text-foreground">
                  Cristiane Alves
                </p>
                <p className="text-brand-green font-medium">
                  Mantenedora e Fundadora
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
