import { beforeEach, describe, expect, it, vi } from "vitest";

const invoke = vi.hoisted(() => vi.fn());
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));

import { enviarPedidoVisita, pedidoVazio, validarVisita } from "./visita";

const pedido = { ...pedidoVazio, nome: "Ana", whatsapp: "(11) 99999-9999", idade: "3" };

describe("pedido de visita", () => {
  beforeEach(() => invoke.mockReset());

  it("exige só nome, WhatsApp e idade", () => {
    expect(Object.keys(validarVisita(pedidoVazio))).toEqual(["nome", "whatsapp", "idade"]);
    expect(validarVisita(pedido)).toEqual({});
    expect(validarVisita({ ...pedido, email: "ana@" })).toHaveProperty("email");
  });

  it("não perde o pedido sem e-mail enquanto a função antiga estiver no ar", async () => {
    invoke.mockResolvedValueOnce({ error: { context: { status: 400 } } }).mockResolvedValueOnce({ error: null });
    await enviarPedidoVisita(pedido);
    expect(invoke).toHaveBeenCalledTimes(2);
    expect(invoke.mock.calls[1][1].body.email).toBe("contato@growupescola.com.br");
    expect(invoke.mock.calls[0][1].body.origin).toBe("Site · Kids · /");
  });

  it("não repete o envio em outros erros, para não duplicar", async () => {
    invoke.mockResolvedValue({ error: { context: { status: 500 } } });
    await expect(enviarPedidoVisita(pedido)).rejects.toBeTruthy();
    expect(invoke).toHaveBeenCalledTimes(1);
  });
});
