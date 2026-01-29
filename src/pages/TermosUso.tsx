import { Layout } from '@/components/layout/Layout';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';

export default function TermosUso() {
  return (
    <Layout>
      <Helmet>
        <title>Termos de Uso | Grow Up Escola Bilíngue</title>
        <meta 
          name="description" 
          content="Termos de Uso do site da Grow Up Escola Bilíngue. Condições de uso, direitos e responsabilidades." 
        />
        <link rel="canonical" href="https://www.growupescola.com.br/termos-de-uso" />
      </Helmet>

      <Breadcrumbs items={[{ label: 'Termos de Uso' }]} />

      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl"
          >
            <h1 className="heading-display text-center">Termos de Uso</h1>
            <p className="mt-4 text-center text-muted-foreground">
              Última atualização: [Data de atualização]
            </p>

            <div className="mt-12 space-y-8 text-muted-foreground">
              <section>
                <h2 className="heading-subsection text-foreground">1. Aceitação dos Termos</h2>
                <p className="mt-4">
                  Ao acessar e utilizar o site da Grow Up Escola Bilíngue, você concorda com estes 
                  Termos de Uso. Se não concordar com alguma condição, pedimos que não utilize o site.
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">2. Uso do Site</h2>
                <p className="mt-4">
                  Este site tem como objetivo fornecer informações sobre a Grow Up Escola Bilíngue, 
                  seus serviços educacionais e facilitar o contato entre interessados e a instituição.
                </p>
                <p className="mt-4">Você concorda em:</p>
                <ul className="mt-4 space-y-2 list-disc pl-6">
                  <li>Fornecer informações verdadeiras e atualizadas nos formulários</li>
                  <li>Não utilizar o site para fins ilegais ou não autorizados</li>
                  <li>Não tentar acessar áreas restritas ou sistemas da escola</li>
                  <li>Não reproduzir ou distribuir conteúdo sem autorização</li>
                </ul>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">3. Propriedade Intelectual</h2>
                <p className="mt-4">
                  Todo o conteúdo deste site – incluindo textos, imagens, logotipos, vídeos e design – 
                  é propriedade da Grow Up Escola Bilíngue ou de seus licenciadores. O uso não 
                  autorizado é proibido e pode resultar em ações legais.
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">4. Informações e Serviços</h2>
                <p className="mt-4">
                  As informações apresentadas no site têm caráter informativo. Valores, vagas, 
                  horários e condições estão sujeitos a alterações. Para informações atualizadas 
                  e oficiais, entre em contato diretamente com a escola.
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">5. Links Externos</h2>
                <p className="mt-4">
                  Nosso site pode conter links para sites de terceiros. Não nos responsabilizamos 
                  pelo conteúdo, políticas de privacidade ou práticas desses sites externos.
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">6. Limitação de Responsabilidade</h2>
                <p className="mt-4">
                  A Grow Up Escola Bilíngue não se responsabiliza por:
                </p>
                <ul className="mt-4 space-y-2 list-disc pl-6">
                  <li>Interrupções temporárias no funcionamento do site</li>
                  <li>Danos decorrentes do uso ou impossibilidade de uso do site</li>
                  <li>Decisões tomadas com base em informações do site sem confirmação oficial</li>
                </ul>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">7. Modificações</h2>
                <p className="mt-4">
                  Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. 
                  As alterações entram em vigor imediatamente após a publicação no site. 
                  O uso continuado constitui aceitação dos novos termos.
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">8. Lei Aplicável</h2>
                <p className="mt-4">
                  Estes Termos são regidos pelas leis brasileiras. Qualquer disputa será 
                  submetida ao foro da comarca de [Cidade], [Estado].
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">9. Contato</h2>
                <p className="mt-4">
                  Para dúvidas sobre estes Termos de Uso, entre em contato:
                </p>
                <p className="mt-4">
                  <strong>E-mail:</strong> [Email]<br />
                  <strong>Telefone:</strong> [Telefone]<br />
                  <strong>Endereço:</strong> [Endereço completo]
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
