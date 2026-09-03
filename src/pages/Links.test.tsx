import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { ScheduleModalProvider } from "@/contexts/ScheduleModalContext";
import Links from "@/pages/Links";

function renderLinks() {
  return render(
    <HelmetProvider>
      <ScheduleModalProvider>
        <Links />
      </ScheduleModalProvider>
    </HelmetProvider>,
  );
}

describe("Links", () => {
  it("mostra só visita, WhatsApp e site", () => {
    renderLinks();

    expect(
      screen.getByRole("button", { name: /agendar visita/i }),
    ).toBeInTheDocument();

    const whatsapp = screen.getByRole("link", { name: /falar.*whatsapp/i });
    expect(whatsapp).toHaveAttribute(
      "href",
      expect.stringContaining("wa.me/5511978663957"),
    );

    const site = screen.getByRole("link", { name: /conhecer o site/i });
    expect(site).toHaveAttribute("href", "https://www.growupescola.com.br/");

    expect(screen.queryByText(/ebook/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/currículo/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/admin/i)).not.toBeInTheDocument();
  });
});
