import { fireEvent, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { WhatsAppMenuProvider } from "@/contexts/WhatsAppMenuContext";
import { WhatsAppMenu } from "@/components/shared/WhatsAppMenu";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));

import Visita from "./Visita";

const abrir = (etapa: string) =>
  render(
    <HelmetProvider>
      <WhatsAppMenuProvider>
        <WhatsAppMenu />
        <MemoryRouter initialEntries={[`/visita/${etapa}`]}>
          <Routes>
            <Route path="/visita/:etapa" element={<Visita />} />
          </Routes>
        </MemoryRouter>
      </WhatsAppMenuProvider>
    </HelmetProvider>,
  );

describe("páginas de anúncio", () => {
  beforeAll(() => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  it.each([
    ["baby", "Baby · Berçário bilíngue em Santo André", "Até 4 crianças por educador"],
    ["kids", "Kids · Educação Infantil bilíngue em Santo André", "Cerca de 80% do dia em inglês"],
    ["grade", "Grade · Fundamental 1 bilíngue em Santo André", "Disciplinas em inglês e preparação Cambridge a partir do 3º ano"],
  ])("%s mostra cidade, prova e botão antes da foto", (etapa, selo, prova) => {
    const { container } = abrir(etapa);
    expect(screen.getByText(selo)).toBeTruthy();
    expect(screen.getAllByText(prova)).toHaveLength(1);
    const botao = screen.getByRole("link", { name: "Agendar minha visita" });
    expect(container.querySelector(botao.getAttribute("href")!)?.querySelector("form")).toBeTruthy();
    const foto = container.querySelector("main img")!;
    expect(botao.compareDocumentPosition(foto) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("a pergunta de valores abre o menu do WhatsApp", () => {
    abrir("kids");
    fireEvent.click(screen.getByText("Quanto custa estudar na Grow Up?"));
    fireEvent.click(screen.getByRole("button", { name: "WhatsApp" }));
    expect(screen.getByText("Como podemos ajudar?")).toBeTruthy();
  });
});
