import { Layout } from '@/components/layout/Layout';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { motion } from 'framer-motion';

export default function PoliticaPrivacidade() {
  return (
    <Layout>
      <Breadcrumbs items={[{ label: 'Política de Privacidade' }]} />

      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl"
          >
            <h1 className="heading-display text-center">[Política de Privacidade]</h1>
            <p className="mt-4 text-center text-muted-foreground">
              Última atualização: [DD/MM/AAAA]
            </p>

            <div className="mt-12 space-y-8 text-muted-foreground">
              <section>
                <h2 className="heading-subsection text-foreground">[1. Introdução]</h2>
                <p className="mt-4">
                  [Placeholder para texto introdutório sobre a política de privacidade, compromisso com a proteção de dados]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[2. Dados Coletados]</h2>
                <p className="mt-4">
                  [Placeholder para lista de dados coletados: nome, email, telefone, etc.]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[3. Uso dos Dados]</h2>
                <p className="mt-4">
                  [Placeholder para descrição de como os dados são utilizados]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[4. Compartilhamento]</h2>
                <p className="mt-4">
                  [Placeholder para política de compartilhamento com terceiros]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[5. Segurança]</h2>
                <p className="mt-4">
                  [Placeholder para medidas de segurança adotadas]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[6. Direitos do Titular]</h2>
                <p className="mt-4">
                  [Placeholder para direitos LGPD: acesso, correção, exclusão, portabilidade]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[7. Cookies]</h2>
                <p className="mt-4">
                  [Placeholder para política de cookies]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[8. Contato]</h2>
                <p className="mt-4">
                  [Placeholder para contato do DPO ou responsável por privacidade]
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
