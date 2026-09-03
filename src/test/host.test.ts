import { describe, it, expect } from "vitest";
import { isLinksHostname, LINKS_HOSTNAME } from "@/lib/host";

describe("isLinksHostname", () => {
  it("reconhece o subdomínio da árvore de links", () => {
    expect(isLinksHostname(LINKS_HOSTNAME)).toBe(true);
  });

  it("não trata o site institucional como árvore", () => {
    expect(isLinksHostname("www.growupescola.com.br")).toBe(false);
    expect(isLinksHostname("growupescola.com.br")).toBe(false);
    expect(isLinksHostname("localhost")).toBe(false);
  });
});
