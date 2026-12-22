import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { ScheduleModalProvider } from "@/contexts/ScheduleModalContext";
import { WhatsAppMenuProvider } from "@/contexts/WhatsAppMenuContext";
import Links from "@/pages/Links";

function renderLinks() {
  return render(
    <HelmetProvider>
      <ScheduleModalProvider>
        <WhatsAppMenuProvider>
          <Links />
        </WhatsAppMenuProvider>
      </ScheduleModalProvider>
    </HelmetProvider>,
  );
}

describe("Links", () => {
  it("mostra visita, WhatsApp com menu, etapas, blog, mapa e site", () => {
    renderLinks();

    expect(screen.getByRole("button", { name: /agendar visita/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /falar no whatsapp/i })).toBeInTheDocument();

    const bercario = screen.getByRole("link", { name: /berçário/i });
    expect(bercario).toHaveAttribute(
      "href",
      "https://www.growupescola.com.br/bercario?utm_source=instagram&utm_medium=social&utm_campaign=links_bio",
    );
    expect(screen.getByRole("link", { name: /educação infantil/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /fundamental i/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /blog/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /como chegar/i })).toHaveAttribute(
      "href",
      expect.stringContaining("google.com/maps"),
    );
    expect(screen.getByRole("link", { name: /conhecer o site/i })).toHaveAttribute(
      "href",
      expect.stringContaining("https://www.growupescola.com.br/?utm_source=instagram"),
    );

    expect(screen.queryByText(/ebook/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/admin/i)).not.toBeInTheDocument();
  });
});
