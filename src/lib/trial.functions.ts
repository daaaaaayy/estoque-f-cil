import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { trialRequestSchema } from "./trial-schema";

export const requestTrial = createServerFn({ method: "POST" })
  .inputValidator((d) => trialRequestSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, businessName, phone, email, trap } = data;
    const id = crypto.randomUUID();
    const isBot = trap.length > 0;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("trial_requests").insert({
      id,
      name,
      business_name: businessName,
      phone,
      email,
      is_suspected_bot: isBot,
    });
    if (error) {
      console.error("trial request insert failed", error.message);
      return { ok: false as const };
    }
    if (isBot) return { ok: true as const }; // guardado, mas sem e-mail

    const result = await notifyOwner(
      {
        subject: "Novo pedido de teste grátis",
        text: `Nome: ${name}\nComércio: ${businessName}\nWhatsApp: ${phone}\nE-mail: ${email}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `trial-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
