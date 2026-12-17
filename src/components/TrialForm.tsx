import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { requestTrial } from "@/lib/trial.functions";
import { trialRequestSchema } from "@/lib/trial-schema";

type Fields = "name" | "businessName" | "phone" | "email";

export function TrialForm() {
  const send = useServerFn(requestTrial);
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [failed, setFailed] = useState(false);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => setFailed(!res.ok),
    onError: () => setFailed(true),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(e.currentTarget);
    const text = (key: string) => {
      const v = form.get(key);
      return typeof v === "string" ? v : "";
    };
    const parsed = trialRequestSchema.safeParse({
      name: text("name"),
      businessName: text("businessName"),
      phone: text("phone"),
      email: text("email"),
      trap: text("site"),
    });
    if (!parsed.success) {
      const next: Partial<Record<Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "businessName" || key === "phone" || key === "email") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setFailed(false);
    mutation.mutate({ data: parsed.data });
  }

  if (mutation.isSuccess && mutation.data.ok) {
    return (
      <div role="status" className="rounded-2xl bg-card p-8 text-center text-card-foreground">
        <CheckCircle2 className="mx-auto size-12 text-primary" aria-hidden />
        <h3 className="mt-4 text-2xl font-bold">Pedido recebido!</h3>
        <p className="mt-2 text-muted-foreground">
          Guardamos seus dados e vamos entrar em contato para liberar o seu teste grátis.
        </p>
      </div>
    );
  }

  const field = (id: Fields, label: string, props: React.ComponentProps<typeof Input>) => (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={id}
        required
        aria-invalid={errors[id] ? true : undefined}
        aria-describedby={errors[id] ? `${id}-erro` : undefined}
        className="h-11 bg-background"
        {...props}
      />
      {errors[id] ? (
        <p id={`${id}-erro`} className="text-sm text-destructive">
          {errors[id]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-4 rounded-2xl bg-card p-6 text-card-foreground sm:p-8"
    >
      {field("name", "Seu nome", { autoComplete: "name", maxLength: 120 })}
      {field("businessName", "Nome do comércio", { autoComplete: "organization", maxLength: 160 })}
      {field("phone", "WhatsApp com DDD", {
        type: "tel",
        inputMode: "tel",
        autoComplete: "tel",
        placeholder: "(11) 90000-0000",
        maxLength: 30,
      })}
      {field("email", "E-mail", { type: "email", autoComplete: "email", maxLength: 200 })}
      {/* Campo escondido contra robôs */}
      <div className="hidden" aria-hidden>
        <label htmlFor="site">Site</label>
        <input id="site" name="site" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {failed ? (
        <p role="alert" className="text-sm text-destructive">
          Não foi possível enviar seu pedido agora. Tente de novo em instantes.
        </p>
      ) : null}
      <Button type="submit" size="lg" className="h-12 w-full text-base" disabled={mutation.isPending}>
        {mutation.isPending ? "Enviando…" : "Quero meu teste grátis"}
      </Button>
    </form>
  );
}
