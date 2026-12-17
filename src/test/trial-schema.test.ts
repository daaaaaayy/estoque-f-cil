import { describe, expect, it } from "vitest";

import { trialRequestSchema } from "@/lib/trial-schema";

const valid = { name: "Ana", businessName: "Mercadinho da Ana", phone: "(11) 91234-5678", email: "Ana@Loja.com" };

describe("pedido de teste grátis", () => {
  it("aceita um pedido completo e normaliza o e-mail", () => {
    const out = trialRequestSchema.parse(valid);
    expect(out.email).toBe("ana@loja.com");
    expect(out.trap).toBe("");
  });
  it("recusa WhatsApp sem DDD", () => {
    expect(trialRequestSchema.safeParse({ ...valid, phone: "91234-5678" }).success).toBe(false);
  });
  it("recusa e-mail inválido", () => {
    expect(trialRequestSchema.safeParse({ ...valid, email: "ana" }).success).toBe(false);
  });
});
