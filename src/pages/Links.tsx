import { Helmet } from "react-helmet-async";
import { Globe } from "lucide-react";
import growupLogo from "@/assets/links/growup-logo.png";
import growupLogoHorizontal from "@/assets/links/growup-logo-horizontal.png";
import { HandsPattern } from "@/components/links/HandsPattern";
import { LinkButton } from "@/components/links/LinkButton";
import { useScheduleModal } from "@/contexts/ScheduleModalContext";

const WHATSAPP_URL = `https://wa.me/5511978663957?text=${encodeURIComponent(
  "Olá, vim pelos links da Grow Up e gostaria de mais informações!",
)}`;
const SITE_URL = "https://www.growupescola.com.br/";

export default function Links() {
  const { openModal } = useScheduleModal();

  return (
    <div className="links-tree relative isolate min-h-svh overflow-x-hidden">
      <Helmet>
        <title>Links | Grow Up Escola Bilíngue</title>
        <meta
          name="description"
          content="WhatsApp, site e agendamento de visita da Grow Up Escola Bilíngue em Santo André."
        />
        <link rel="canonical" href="https://www.growupescola.com.br/links" />
        <meta property="og:title" content="Links | Grow Up Escola Bilíngue" />
        <meta
          property="og:description"
          content="Fale no WhatsApp, acesse o site ou agende uma visita à Grow Up."
        />
        <meta property="og:url" content="https://www.growupescola.com.br/links" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.com.br/og-image.jpg" />
      </Helmet>

      <HandsPattern />

      <main className="relative z-10 mx-auto flex min-h-svh w-full max-w-md flex-col px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-10 sm:pb-16">
        <header className="mb-6 animate-fade-in text-center sm:mb-8">
          <div className="mx-auto mb-3 h-24 w-24 animate-float sm:mb-4 sm:h-28 sm:w-28">
            <img
              src={growupLogo}
              alt="Grow Up Escola Bilíngue"
              className="h-full w-full object-contain drop-shadow-lg"
            />
          </div>
          <h1 className="mb-2 text-xl font-bold leading-tight text-foreground sm:text-2xl">
            Grow Up Escola Bilíngue
          </h1>
          <p className="mx-auto max-w-[22rem] text-sm leading-relaxed text-muted-foreground sm:text-base">
            Do berçário ao Fundamental I, em um ambiente bilíngue, seguro e
            acolhedor.
          </p>
        </header>

        <nav aria-label="Links da Grow Up" className="flex-1">
          <section className="mb-6 space-y-3 sm:mb-8">
            <LinkButton variant="green" emoji="✅" onClick={openModal} delay={100}>
              Matrículas Abertas – Agendar Visita
            </LinkButton>

            <LinkButton variant="red" emoji="📲" href={WHATSAPP_URL} delay={150}>
              Falar com a Equipe pelo WhatsApp
            </LinkButton>
          </section>

          <div className="section-divider" />

          <section className="mb-6 sm:mb-8">
            <LinkButton variant="blue" icon={Globe} href={SITE_URL} delay={200}>
              Conhecer o site
            </LinkButton>
          </section>
        </nav>

        <footer
          className="mt-auto pt-8 animate-fade-in text-center sm:pt-12"
          style={{ animationDelay: "550ms" }}
        >
          <img
            src={growupLogoHorizontal}
            alt=""
            className="mx-auto mb-3 h-9 w-auto max-w-[70%] object-contain opacity-60 sm:h-12"
          />
          <p className="px-2 text-xs leading-relaxed text-muted-foreground/70">
            R. Japão, 1058 – Jardim Santo Antônio
            <br />
            Santo André – SP
          </p>
        </footer>
      </main>
    </div>
  );
}
