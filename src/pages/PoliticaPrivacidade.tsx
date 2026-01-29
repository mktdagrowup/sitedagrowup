import { Layout } from '@/components/layout/Layout';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';

export default function PoliticaPrivacidade() {
  return (
    <Layout>
      <Helmet>
        <title>Política de Privacidade | Grow Up Escola Bilíngue</title>
        <meta 
          name="description" 
          content="Política de Privacidade da Grow Up Escola Bilíngue. Saiba como coletamos, usamos e protegemos seus dados pessoais." 
        />
        <link rel="canonical" href="https://www.growupescola.com.br/politica-de-privacidade" />
      </Helmet>

      <Breadcrumbs items={[{ label: 'Política de Privacidade' }]} />

      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl"
          >
            <h1 className="heading-display text-center">Política de Privacidade</h1>
            <p className="mt-4 text-center text-muted-foreground">
              Última atualização: [Data de atualização]
            </p>

            <div className="mt-12 space-y-8 text-muted-foreground">
              <section>
                <h2 className="heading-subsection text-foreground">1. Introdução</h2>
                <p className="mt-4">
                  A Grow Up Escola Bilíngue ("nós", "nosso" ou "Escola") respeita sua privacidade 
                  e está comprometida em proteger seus dados pessoais. Esta Política de Privacidade 
                  explica como coletamos, usamos, armazenamos e protegemos as informações que você 
                  nos fornece ao utilizar nosso site e serviços.
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">2. Dados que Coletamos</h2>
                <p className="mt-4">Podemos coletar os seguintes tipos de informações:</p>
                <ul className="mt-4 space-y-2 list-disc pl-6">
                  <li><strong>Dados de identificação:</strong> nome, CPF, RG dos responsáveis e alunos</li>
                  <li><strong>Dados de contato:</strong> e-mail, telefone, WhatsApp, endereço</li>
                  <li><strong>Dados do aluno:</strong> data de nascimento, informações de saúde relevantes, histórico escolar</li>
                  <li><strong>Dados de navegação:</strong> cookies, endereço IP, páginas visitadas</li>
                </ul>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">3. Como Usamos seus Dados</h2>
                <p className="mt-4">Utilizamos seus dados para:</p>
                <ul className="mt-4 space-y-2 list-disc pl-6">
                  <li>Responder às suas solicitações de contato e agendamento de visitas</li>
                  <li>Processar matrículas e gerenciar a relação escolar</li>
                  <li>Enviar comunicações sobre a escola (com seu consentimento)</li>
                  <li>Melhorar nossos serviços e experiência no site</li>
                  <li>Cumprir obrigações legais e regulatórias</li>
                </ul>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">4. Compartilhamento de Dados</h2>
                <p className="mt-4">
                  Não vendemos seus dados pessoais. Podemos compartilhar informações com:
                </p>
                <ul className="mt-4 space-y-2 list-disc pl-6">
                  <li>Prestadores de serviços essenciais (sistemas de gestão escolar, plataformas de comunicação)</li>
                  <li>Autoridades educacionais, quando exigido por lei</li>
                  <li>Empresas de transporte escolar credenciadas (apenas dados necessários para o serviço)</li>
                </ul>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">5. Segurança dos Dados</h2>
                <p className="mt-4">
                  Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso 
                  não autorizado, perda, alteração ou divulgação indevida. Isso inclui criptografia, 
                  controle de acesso e treinamento da equipe.
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">6. Seus Direitos (LGPD)</h2>
                <p className="mt-4">
                  De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:
                </p>
                <ul className="mt-4 space-y-2 list-disc pl-6">
                  <li>Confirmar a existência de tratamento dos seus dados</li>
                  <li>Acessar seus dados pessoais</li>
                  <li>Corrigir dados incompletos, inexatos ou desatualizados</li>
                  <li>Solicitar a exclusão de dados desnecessários</li>
                  <li>Revogar o consentimento a qualquer momento</li>
                  <li>Solicitar a portabilidade dos dados</li>
                </ul>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">7. Cookies</h2>
                <p className="mt-4">
                  Nosso site utiliza cookies para melhorar sua experiência de navegação. Cookies são 
                  pequenos arquivos armazenados no seu dispositivo que nos ajudam a entender como você 
                  usa o site. Você pode configurar seu navegador para recusar cookies, mas isso pode 
                  afetar algumas funcionalidades.
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">8. Contato</h2>
                <p className="mt-4">
                  Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato:
                </p>
                <p className="mt-4">
                  <strong>E-mail:</strong> [Email de privacidade]<br />
                  <strong>Telefone:</strong> [Telefone]<br />
                  <strong>Endereço:</strong> [Endereço completo]
                </p>
              </section>

              <section>
                <h2 className="heading-subsection text-foreground">9. Atualizações</h2>
                <p className="mt-4">
                  Esta política pode ser atualizada periodicamente. Recomendamos que você a revise 
                  regularmente. A data da última atualização está indicada no início do documento.
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
