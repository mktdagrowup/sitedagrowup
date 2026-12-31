import { describe, expect, it } from "vitest";
import { etapaPorCaminho, etapaPorIdade, etapaPorValor, trackVisita, trackWhatsApp } from "./whatsapp";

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

describe("agendamento de visita", () => {
  it("separa as faixas dos formulários nas etapas", () => {
    expect(etapaPorValor("menor")).toBeNull();
    expect(etapaPorValor("1")).toBe("baby");
    expect(etapaPorValor("2")).toBe("kids");
    expect(etapaPorValor("5")).toBe("kids");
    expect(etapaPorValor("6")).toBe("grade");
    expect(etapaPorCaminho("/educacao-infantil/")).toBe("kids");
    expect(etapaPorCaminho("/visita/grade")).toBe("grade");
    expect(etapaPorCaminho("/sobre")).toBeUndefined();
  });

  it("dispara a conversão de visita da etapa", () => {
    const calls: unknown[][] = [];
    const w = window as Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
    w.dataLayer = [];
    w.gtag = (...a: unknown[]) => calls.push(a);
    trackVisita("menor");
    expect(calls).toHaveLength(0);
    trackVisita("3");
    expect(calls).toEqual([
      ["event", "conversion", { send_to: "AW-18125157953/MMmoCKycs9IdEMHs38JD", value: 1, currency: "BRL" }],
    ]);
    delete w.gtag;
  });
});

describe("idade abaixo do Baby 2", () => {
  it("não dispara conversão de matrícula", () => {
    const calls: unknown[][] = [];
    const w = window as Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
    w.dataLayer = [];
    w.gtag = (...a: unknown[]) => calls.push(a);
    trackWhatsApp("matricula", { etapa: "abaixo_da_idade", idade_crianca: 0 });
    expect(calls).toHaveLength(0);
    delete w.gtag;
  });
});
