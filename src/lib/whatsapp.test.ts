import { describe, expect, it } from "vitest";
import { etapaPorIdade, trackWhatsApp } from "./whatsapp";

describe("etapaPorIdade", () => {
  it("separa Berçário, Kids e Grade pela idade", () => {
    expect(etapaPorIdade(0)).toBe("baby");
    expect(etapaPorIdade(1)).toBe("baby");
    expect(etapaPorIdade(2)).toBe("kids");
    expect(etapaPorIdade(5)).toBe("kids");
    expect(etapaPorIdade(6)).toBe("grade");
    expect(etapaPorIdade(10)).toBe("grade");
  });
});

describe("trackWhatsApp", () => {
  it("manda o evento de matrícula com etapa e idade para o Tag Manager", () => {
    const w = window as Window & { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = [];
    trackWhatsApp("matricula", { etapa: "kids", idade_crianca: 3 });
    expect(w.dataLayer[0]).toEqual({
      event: "whatsapp_matricula",
      whatsapp_assunto: "matricula",
      etapa: "kids",
      idade_crianca: 3,
    });
  });
});

describe("conversão do Google Ads", () => {
  it("dispara só a conversão da etapa escolhida, e nada para secretaria", () => {
    const calls: unknown[][] = [];
    const w = window as Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
    w.dataLayer = [];
    w.gtag = (...a: unknown[]) => calls.push(a);
    trackWhatsApp("secretaria");
    expect(calls).toHaveLength(0);
    trackWhatsApp("matricula", { etapa: "grade", idade_crianca: 7 });
    expect(calls).toEqual([
      ["event", "conversion", { send_to: "AW-18125157953/nNkLCMGAt9IdEMHs38JD", value: 1, currency: "BRL" }],
    ]);
    delete w.gtag;
  });
});
