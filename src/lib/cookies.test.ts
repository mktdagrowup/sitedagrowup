import { beforeEach, describe, expect, it, vi } from "vitest";

const conversoes = () =>
  ((window as Window & { dataLayer?: ArrayLike<unknown>[] }).dataLayer ?? []).filter((x) => x[1] === "conversion");

describe("conversões antes da escolha de cookies", () => {
  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    const w = window as Window & { dataLayer?: unknown; gtag?: unknown };
    delete w.dataLayer;
    delete w.gtag;
  });

  it("espera o aceite e envia uma vez só", async () => {
    const { aceitarCookies, registrarConversao } = await import("./cookies");
    registrarConversao("AW-1/a");
    expect(conversoes()).toHaveLength(0);
    aceitarCookies();
    expect(conversoes()).toHaveLength(1);
    aceitarCookies();
    expect(conversoes()).toHaveLength(1);
  });

  it("descarta se a pessoa recusa", async () => {
    const { aceitarCookies, recusarCookies, registrarConversao } = await import("./cookies");
    registrarConversao("AW-1/a");
    recusarCookies();
    registrarConversao("AW-1/b");
    aceitarCookies();
    expect(conversoes()).toHaveLength(0);
  });
});
