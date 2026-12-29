import { Helmet } from "react-helmet-async";
import { BookOpen, Calendar, Globe, MapPin, MessageCircle } from "lucide-react";
import growupLogo from "@/assets/links/growup-logo.png";
import growupLogoHorizontal from "@/assets/links/growup-logo-horizontal.png";
import { OrganicShapes } from "@/components/links/OrganicShapes";
import { LinkButton } from "@/components/links/LinkButton";
import { useScheduleModal } from "@/contexts/ScheduleModalContext";
import { useWhatsAppMenu } from "@/contexts/WhatsAppMenuContext";

const SITE = "https://www.growupescola.com.br";
/** Marca a origem nos relatórios (Google Analytics): quem chegou pelos links do Instagram */
const UTM = "utm_source=instagram&utm_medium=social&utm_campaign=links_bio";
const siteLink = (path: string) => `${SITE}${path}?${UTM}`;

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Grow+Up+Bilingual+School+R.+Jap%C3%A3o+1058+Santo+Andr%C3%A9";

const etapas = [
  { label: "Baby · Berçário a partir de 1 ano e 3 meses", path: "/bercario", variant: "baby" as const },
  { label: "Kids · Educação Infantil, 2 a 5 anos", path: "/educacao-infantil", variant: "kids" as const },
  { label: "Grade · Fundamental 1, 1º ao 5º ano", path: "/fundamental", variant: "grade" as const },
];

export default function Links() {
  const { openModal } = useScheduleModal();
  const { openMenu } = useWhatsAppMenu();

  return (
    <div className="links-tree relative isolate min-h-svh overflow-x-hidden">
      <Helmet>
        <title>Links | Grow Up Escola Bilíngue</title>
        <meta
          name="description"
          content="Matrículas 2027, WhatsApp, etapas e localização da Grow Up Escola Bilíngue em Santo André."
        />
        <link rel="canonical" href="https://www.growupescola.com.br/links" />
        <meta property="og:title" content="Links | Grow Up Escola Bilíngue" />
        <meta
          property="og:description"
          content="Agende uma visita, fale no WhatsApp e conheça cada etapa da Grow Up."
        />
        <meta property="og:url" content="https://www.growupescola.com.br/links" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://growupescola.com.br/og-image.jpg" />
      </Helmet>

      <OrganicShapes />

      <main className="relative z-10 mx-auto flex min-h-svh w-full max-w-md flex-col px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-10 sm:pb-16">
        <header className="mb-7 animate-fade-in text-center">
          <div className="mx-auto mb-3 h-24 w-24 sm:h-28 sm:w-28">
            <img
              src={growupLogo}
              alt="Grow Up Escola Bilíngue"
              className="h-full w-full object-contain"
            />
          </div>
          <h1 className="mb-2 text-xl font-bold leading-tight text-[#0063BE] sm:text-2xl">
            Grow Up Escola Bilíngue
          </h1>
          <p className="mx-auto max-w-[22rem] text-sm leading-relaxed text-[#4A4A4A] sm:text-base">
            Do Baby ao Grade, em um ambiente bilíngue, seguro e acolhedor.
          </p>
        </header>

        <nav aria-label="Links da Grow Up" className="flex-1 space-y-7">
          <section className="space-y-3">
            <LinkButton variant="red" icon={Calendar} onClick={openModal} delay={100}>
              Matrículas 2027 · Agendar visita
            </LinkButton>
            <LinkButton variant="whatsapp" icon={MessageCircle} onClick={openMenu} delay={150}>
              Falar no WhatsApp
            </LinkButton>
          </section>

          <section className="space-y-3">
            <h2 className="links-section-title">Conheça cada etapa</h2>
            {etapas.map((etapa, i) => (
              <LinkButton
                key={etapa.path}
                variant={etapa.variant}
                href={siteLink(etapa.path)}
                external={false}
                delay={200 + i * 50}
              >
                {etapa.label}
              </LinkButton>
            ))}
          </section>

          <section className="space-y-3">
            <h2 className="links-section-title">Mais da Grow Up</h2>
            <LinkButton variant="outline" icon={BookOpen} href={siteLink("/blog")} external={false} delay={350}>
              Dicas para pais no blog
            </LinkButton>
            <LinkButton variant="outline" icon={MapPin} href={MAPS_URL} delay={400}>
              Como chegar
            </LinkButton>
            <LinkButton variant="blue" icon={Globe} href={siteLink("/")} external={false} delay={450}>
              Conhecer o site
            </LinkButton>
          </section>
        </nav>

        <footer
          className="mt-auto pt-10 animate-fade-in text-center"
          style={{ animationDelay: "550ms" }}
        >
          <img
            src={growupLogoHorizontal}
            alt=""
            className="mx-auto mb-3 h-9 w-auto max-w-[70%] object-contain opacity-70 sm:h-11"
          />
          <p className="px-2 text-xs leading-relaxed text-[#4A4A4A]/70">
            R. Japão, 1058 – Jardim Santo Antônio
            <br />
            Santo André – SP
          </p>
        </footer>
      </main>
    </div>
  );
}
