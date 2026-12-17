import { z } from "zod";

// Regras do formulário de teste grátis, usadas no navegador e no servidor.
export const trialRequestSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(120),
  businessName: z.string().trim().min(2, "Informe o nome do comércio").max(160),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Informe o WhatsApp com DDD"),
  email: z.string().trim().toLowerCase().email("Informe um e-mail válido").max(200),
  // Campo escondido: pessoas deixam vazio, robôs costumam preencher.
  trap: z.string().max(200).default(""),
});

export type TrialRequestInput = z.input<typeof trialRequestSchema>;
