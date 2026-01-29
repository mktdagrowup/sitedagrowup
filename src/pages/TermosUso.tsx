import { Layout } from '@/components/layout/Layout';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { motion } from 'framer-motion';

export default function TermosUso() {
  return (
    <Layout>
      <Breadcrumbs items={[{ label: 'Termos de Uso' }]} />

      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl"
          >
            <h1 className="heading-display text-center">[Termos de Uso]</h1>
            <p className="mt-4 text-center text-muted-foreground">
              Última atualização: [DD/MM/AAAA]
            </p>

            <div className="mt-12 space-y-8 text-muted-foreground">
              <section>
                <h2 className="heading-subsection text-foreground">[1. Aceitação dos Termos]</h2>
                <p className="mt-4">
                  [Placeholder para texto sobre aceitação dos termos ao usar o site]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[2. Uso do Site]</h2>
                <p className="mt-4">
                  [Placeholder para regras de uso do site]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[3. Propriedade Intelectual]</h2>
                <p className="mt-4">
                  [Placeholder para direitos autorais, marcas, conteúdo]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[4. Limitação de Responsabilidade]</h2>
                <p className="mt-4">
                  [Placeholder para limitações legais]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[5. Modificações]</h2>
                <p className="mt-4">
                  [Placeholder para política de alterações nos termos]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[6. Lei Aplicável]</h2>
                <p className="mt-4">
                  [Placeholder para jurisdição e foro]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">[7. Contato]</h2>
                <p className="mt-4">
                  [Placeholder para contato em caso de dúvidas sobre os termos]
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
