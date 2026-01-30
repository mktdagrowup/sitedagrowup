import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/shared/Hero';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { GridDiferenciais } from '@/components/shared/GridDiferenciais';
import { CTASection } from '@/components/shared/CTASection';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Globe, Brain, Heart, Sparkles, BookOpen, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const pilares = [
  { icon: Globe, title: 'Imersão Natural', description: 'Seu filho não traduz: ele pensa em inglês. A imersão cria conexões neurais diretas com o segundo idioma, como acontece com a língua materna.' },
  { icon: Brain, title: 'Aprendizado Ativo', description: 'Metodologias que colocam a criança como protagonista. Projetos, experimentos e desafios que desenvolvem autonomia e pensamento crítico.' },
  { icon: Heart, title: 'Desenvolvimento Socioemocional', description: 'Habilidades como empatia, colaboração e autocontrole são trabalhadas intencionalmente ao longo do dia.' },
  { icon: Sparkles, title: 'Criatividade e Expressão', description: 'Arte, música, teatro e movimento não são "extras" – são parte essencial do desenvolvimento integral.' },
  { icon: BookOpen, title: 'Base Acadêmica Sólida', description: 'Currículo completo BNCC, com rigor acadêmico e metodologias que garantem aprendizado significativo e duradouro.' },
  { icon: Users, title: 'Parceria com Famílias', description: 'Comunicação constante, reuniões periódicas e participação ativa dos pais no processo educacional.' },
];

const comoFunciona = [
  { number: '01', title: 'Ambiente 100% bilíngue', description: 'Professores fluentes, sinalização em dois idiomas, materiais bilíngues. O inglês está presente em cada canto da escola.' },
  { number: '02', title: 'Professores especializados', description: 'Equipe formada em educação bilíngue, com capacitação contínua e paixão pelo desenvolvimento infantil.' },
  { number: '03', title: 'Currículo integrado', description: 'Não ensinamos inglês separado do conteúdo. As disciplinas são ministradas em inglês, tornando o idioma ferramenta de aprendizado.' },
];

const faqMetodologia = [
  {
    question: 'O que é educação bilíngue imersiva?',
    answer: 'Na imersão, o inglês não é ensinado como matéria isolada. Parte do dia escolar acontece naturalmente em inglês: atividades, brincadeiras, projetos e rotinas. A criança absorve o idioma vivenciando-o, como acontece com a língua materna.',
  },
  {
    question: 'Qual a diferença entre escola bilíngue e escola com inglês reforçado?',
    answer: 'Escolas com "inglês reforçado" oferecem mais horas de aula de inglês, mas como matéria separada. Na escola bilíngue, o inglês é meio de aprendizado: seu filho aprende ciências, arte e matemática em inglês. A diferença nos resultados é significativa.',
  },
  {
    question: 'Meu filho não vai confundir os dois idiomas?',
    answer: 'Não. O cérebro infantil é naturalmente preparado para processar múltiplos idiomas. Estudos mostram que crianças bilíngues desenvolvem maior flexibilidade cognitiva e melhor capacidade de concentração.',
  },
  {
    question: 'Com que idade é melhor começar a educação bilíngue?',
    answer: 'Quanto antes, melhor. Até os 6 anos, o cérebro está na fase de maior plasticidade para aquisição de idiomas. Mas crianças que iniciam mais tarde também alcançam excelentes resultados com nossa metodologia de imersão.',
  },
  {
    question: 'A imersão não prejudica o português?',
    answer: 'Pelo contrário. Pesquisas mostram que crianças bilíngues desenvolvem maior consciência metalinguística, o que beneficia ambos os idiomas. Na Grow Up, português e inglês se complementam.',
  },
  {
    question: 'Como vocês garantem a qualidade do inglês ensinado?',
    answer: 'Nossos professores são fluentes e capacitados em educação bilíngue. Seguimos metodologias internacionais reconhecidas e preparamos os alunos para certificações Cambridge, que atestam o nível de proficiência.',
  },
];

export default function Metodologia() {
  return (
    <Layout>
      <Helmet>
        <title>Metodologia Bilíngue Imersiva | Grow Up Escola Bilíngue</title>
        <meta 
          name="description" 
          content="Conheça a metodologia de imersão bilíngue da Grow Up. Seu filho vive o inglês naturalmente, desenvolvendo fluência real sem tradução. Saiba como funciona!" 
        />
        <meta name="keywords" content="metodologia bilíngue, imersão em inglês, educação bilíngue imersiva, como funciona escola bilíngue" />
        <link rel="canonical" href="https://www.growupescola.com.br/metodologia" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Metodologia Bilíngue Imersiva | Grow Up" />
        <meta property="og:description" content="Entenda como funciona a imersão bilíngue. Seu filho aprende inglês naturalmente, sem tradução, desenvolvendo fluência real." />
        <meta property="og:url" content="https://www.growupescola.com.br/metodologia" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.lovable.app/og-image.jpg" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Metodologia Bilíngue Imersiva | Grow Up" />
        <meta name="twitter:description" content="Imersão bilíngue: seu filho aprende inglês naturalmente, sem tradução, desenvolvendo fluência real." />
        <meta name="twitter:image" content="https://growupescola.lovable.app/og-image.jpg" />
      </Helmet>

      <Breadcrumbs items={[{ label: 'Metodologia' }]} />

      <Hero
        variant="page"
        headline="Metodologia Bilíngue Imersiva"
        subheadline="Na Grow Up, seu filho não estuda inglês como matéria. Ele vive experiências reais no idioma, desenvolvendo fluência natural e duradoura."
      />

      {/* O que é Imersão */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="badge-primary">Bilinguismo Real</span>
              <h2 className="heading-section mt-4">O que é <span className="text-brand-blue">educação bilíngue</span> imersiva?</h2>
              <p className="mt-4 text-muted-foreground">
                Imagine seu filho aprendendo ciências, fazendo arte, brincando no playground – 
                tudo isso em inglês. Não como exercício, mas como experiência real. É assim 
                que a fluência acontece: naturalmente, sem decoreba, sem pressão.
              </p>
              <p className="mt-4 text-muted-foreground">
                Na imersão bilíngue, o cérebro não traduz. Ele cria conexões diretas com o 
                segundo idioma, exatamente como fez com o português. O resultado são crianças 
                que pensam, sonham e se expressam com igual facilidade em dois idiomas.
              </p>
              <p className="mt-4 text-muted-foreground">
                Isso não é teoria: é o que praticamos todos os dias na Grow Up, do berçário 
                ao 5º ano. E os resultados estão nos nossos alunos, nas certificações internacionais 
                e no feedback das famílias.
              </p>
              <div className="mt-8">
                <Link to="/contato" className="btn-cta-primary inline-flex items-center gap-2">
                  Agendar Visita
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="aspect-video overflow-hidden rounded-2xl bg-muted"
            >
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                [Vídeo ou imagem: aula em inglês acontecendo]
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pilares */}
      <GridDiferenciais
        title="Pilares da nossa metodologia"
        subtitle="Os fundamentos que guiam nossa prática pedagógica diária"
        items={pilares}
        columns={3}
      />

      {/* Como Funciona */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">Como funciona na <span className="text-brand-red">prática</span>?</h2>
            <p className="mt-4 text-muted-foreground">
              A imersão bilíngue não acontece por mágica. É resultado de ambiente, equipe e currículo 
              cuidadosamente integrados.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {comoFunciona.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-xl border bg-card p-8"
              >
                <span className="text-5xl font-bold text-primary/20">{item.number}</span>
                <h3 className="mt-4 font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferença: Bilíngue vs Inglês */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-4xl"
          >
            <h2 className="heading-section text-center">Escola <span className="text-brand-green">bilíngue</span> vs. Curso de <span className="text-brand-yellow">inglês</span></h2>
            <p className="mt-4 text-muted-foreground text-center">
              Entenda por que a educação bilíngue gera resultados muito superiores
            </p>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div className="rounded-xl border-2 border-muted p-6">
                <h3 className="font-display text-lg font-semibold text-muted-foreground">Curso de Inglês Tradicional</h3>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground">•</span>
                    Inglês como matéria isolada (2-5h por semana)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground">•</span>
                    Foco em gramática e tradução
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground">•</span>
                    Aprendizado baseado em memorização
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground">•</span>
                    Contexto artificial de sala de aula
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground">•</span>
                    Anos para alcançar fluência básica
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border-2 border-primary bg-primary/5 p-6">
                <h3 className="font-display text-lg font-semibold text-primary">Escola Bilíngue Imersiva</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    Inglês como meio de aprendizado (50% do dia)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    Foco em comunicação real e contexto
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    Aprendizado natural por vivência
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    Situações reais: projetos, brincadeiras, rotina
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    Fluência desenvolvida ao longo da infância
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Resultados / Certificações */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center mb-12"
          >
            <h2 className="heading-section">Resultados <span className="text-brand-red">comprovados</span></h2>
            <p className="mt-4 text-muted-foreground">
              Nossa metodologia é validada por certificações internacionais e pelo sucesso dos nossos alunos.
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-8">
            {['Cambridge Assessment', 'Parceiro Metodológico', 'Certificação X', 'Parceria Y'].map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex h-20 w-48 items-center justify-center rounded-lg bg-card border text-sm text-muted-foreground"
              >
                [Logo {partner}]
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FAQAccordion
        title="Dúvidas sobre a metodologia"
        subtitle="As perguntas mais comuns sobre educação bilíngue imersiva"
        items={faqMetodologia}
      />

      <CTASection 
        variant="dark"
        headline="Quer ver a imersão bilíngue acontecendo?"
        subheadline="Agende uma visita e observe uma aula real. Nada melhor do que ver com seus próprios olhos como seu filho pode aprender inglês naturalmente."
        ctaText="Agendar Visita"
      />
    </Layout>
  );
}
