import { afterEach, describe, expect, it } from "vitest";
import { descreverOrigem, fraseDaPagina, guardarCanal, lerCanal } from "./origem";

describe("origem do contato", () => {
  afterEach(() => guardarCanal(""));

  it("reconhece o canal pelo link", () => {
    expect(lerCanal("?gclid=abc")).toBe("Google Ads");
    expect(lerCanal("?utm_source=google&utm_medium=cpc")).toBe("Google Ads");
    expect(lerCanal("?utm_source=instagram&utm_medium=paid")).toBe("Anúncio no Instagram ou Facebook");
    expect(lerCanal("?utm_source=ig&utm_medium=social")).toBe("Instagram ou Facebook");
    expect(lerCanal("?fbclid=abc")).toBe("Instagram ou Facebook");
    expect(lerCanal("")).toBe("Site");
  });

  it("limpa textos estranhos vindos do link", () => {
    expect(lerCanal(`?utm_source=${encodeURIComponent('<b>"folheto"</b>')}`)).toBe("bfolhetob");
    expect(lerCanal(`?utm_source=${"a".repeat(200)}`)).toHaveLength(30);
  });

  it("monta a linha do e-mail e lembra o canal ao trocar de página", () => {
    guardarCanal("?gclid=abc");
    expect(descreverOrigem("kids", "/visita/kids")).toBe("Google Ads · Kids · /visita/kids");
    expect(descreverOrigem(null, "/contato")).toBe("Google Ads · /contato");
  });

  it("diz a página no WhatsApp, sem campanha", () => {
    expect(fraseDaPagina("/visita/kids")).toBe("Vim pela página do Kids.");
    expect(fraseDaPagina("/bercario/")).toBe("Vim pela página do Baby.");
    expect(fraseDaPagina("/")).toBe("Vim pela página inicial.");
    expect(fraseDaPagina("/blog/um-texto")).toBe("Vim pelo blog.");
    expect(fraseDaPagina("/outra")).toBe("Vim pelo site.");
  });
});
