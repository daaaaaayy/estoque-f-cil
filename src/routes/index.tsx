import { createFileRoute } from "@tanstack/react-router";
import { Boxes, ClipboardCheck, ScanBarcode, Store, Pill, Shirt, Warehouse } from "lucide-react";

import heroImg from "@/assets/hero-leitor.jpg";
import { TrialForm } from "@/components/TrialForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const title = "Leitor de Código de Barras — estoque e balanço no celular";
const description =
  "Controle o estoque, faça o balanço e leia códigos de barras com o celular. Feito para pequenos comércios. Peça seu teste grátis.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: Boxes,
    code: "01",
    title: "Controle de estoque",
    text: "Veja quanto tem de cada produto, registre entradas e saídas e saiba a hora de repor antes de faltar na prateleira.",
  },
  {
    icon: ClipboardCheck,
    code: "02",
    title: "Balanço sem planilha",
    text: "Conte os produtos direto no celular. O aplicativo compara a contagem com o estoque e mostra onde estão as diferenças.",
  },
  {
    icon: ScanBarcode,
    code: "03",
    title: "Leitor de código de barras",
    text: "Aponte a câmera para o código e o produto aparece na tela. Sem digitar nome, sem procurar em lista.",
  },
];

const steps = [
  { title: "Cadastre os produtos", text: "Leia o código de barras de cada item e informe a quantidade." },
  { title: "Registre o dia a dia", text: "Lance entradas e saídas conforme a mercadoria chega e sai." },
  { title: "Faça o balanço", text: "Conte a loja pelo celular e confira as diferenças na hora." },
];

const audience = [
  { icon: Store, label: "Mercadinhos" },
  { icon: Shirt, label: "Lojas" },
  { icon: Pill, label: "Farmácias" },
  { icon: Warehouse, label: "Depósitos" },
];

const faqs = [
  {
    q: "Preciso comprar um leitor de código de barras?",
    a: "Não. A leitura é feita com a câmera do próprio celular.",
  },
  {
    q: "Como funciona o teste grátis?",
    a: "Você preenche o formulário desta página com seu contato e nós liberamos o seu acesso para experimentar.",
  },
  {
    q: "Serve para um comércio pequeno?",
    a: "Sim. O aplicativo foi pensado para mercadinhos, lojas, farmácias e depósitos de bairro.",
  },
];

function Logo() {
  return (
    <span className="flex min-w-0 items-center gap-2.5 font-display text-base font-bold sm:text-lg">
      <img src="/favicon.svg" alt="" className="size-8 shrink-0 rounded-lg" />
      <span className="truncate">Leitor de Código de Barras</span>
    </span>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3">
          <Logo />
          <nav className="flex items-center gap-6 text-sm font-medium">
            <a href="#recursos" className="hidden hover:text-primary md:inline">
              Recursos
            </a>
            <a href="#como-funciona" className="hidden hover:text-primary md:inline">
              Como funciona
            </a>
            <a href="#duvidas" className="hidden hover:text-primary md:inline">
              Dúvidas
            </a>
            <a
              href="#teste-gratis"
              className="rounded-full bg-primary px-4 py-2 text-primary-foreground transition-colors hover:bg-primary-deep"
            >
              Teste grátis
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium tracking-wide text-accent-foreground uppercase">
              Para pequenos comércios
            </p>
            <h1 className="mt-5 text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl lg:text-6xl">
              Seu estoque em dia, <span className="text-primary">na palma da mão.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Controle de estoque, balanço e leitor de código de barras em um só aplicativo. Aponte
              a câmera, conte e pronto.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#teste-gratis"
                className="rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-lift transition-colors hover:bg-primary-deep"
              >
                Pedir teste grátis
              </a>
              <a href="#recursos" className="font-semibold text-primary underline-offset-4 hover:underline">
                Ver o que ele faz
              </a>
            </div>
            <div className="mt-12 max-w-xs" aria-hidden>
              <div className="relative h-12 overflow-hidden text-foreground">
                <div className="barcode-stripes h-full w-full" />
                <div className="scan-line absolute inset-x-0 top-0 h-0.5 bg-destructive" />
              </div>
              <p className="mt-1.5 font-mono text-xs tracking-[0.35em] text-muted-foreground">
                7 891234 567895
              </p>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 -rotate-3 rounded-[2rem] bg-accent" aria-hidden />
            <img
              src={heroImg}
              alt="Celular lendo o código de barras de um produto na prateleira de um mercadinho"
              width={1152}
              height={1440}
              fetchPriority="high"
              className="relative aspect-[4/5] w-full rounded-[1.75rem] object-cover shadow-lift"
            />
          </div>
        </section>

        <section id="recursos" className="scroll-mt-20 border-y border-border bg-secondary">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">
              Três tarefas chatas. Um aplicativo só.
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {features.map((f) => (
                <article key={f.code} className="rounded-2xl border border-border bg-card p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                      <f.icon className="size-6" aria-hidden />
                    </span>
                    <span className="font-mono text-sm text-muted-foreground">{f.code}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{f.title}</h3>
                  <p className="mt-2 text-muted-foreground">{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">Como funciona</h2>
              <p className="mt-4 text-muted-foreground">
                Feito para quem cuida do balcão e do estoque ao mesmo tempo.
              </p>
              <ul className="mt-8 grid grid-cols-2 gap-3">
                {audience.map((a) => (
                  <li
                    key={a.label}
                    className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3 font-medium"
                  >
                    <a.icon className="size-5 shrink-0 text-primary" aria-hidden />
                    {a.label}
                  </li>
                ))}
              </ul>
            </div>
            <ol className="space-y-4">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-2xl border border-border bg-card p-6"
                >
                  <span className="font-display text-4xl font-extrabold text-accent">{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-bold">{s.title}</h3>
                    <p className="mt-1 text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="teste-gratis" className="scroll-mt-16 bg-primary-deep text-primary-foreground">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold sm:text-5xl">Experimente de graça.</h2>
              <p className="mt-4 max-w-md text-lg opacity-85">
                Deixe seu contato e liberamos o seu acesso para testar o aplicativo no seu comércio.
              </p>
              <div className="barcode-stripes mt-10 h-10 max-w-xs text-accent" aria-hidden />
            </div>
            <TrialForm />
          </div>
        </section>

        <section id="duvidas" className="mx-auto max-w-3xl scroll-mt-20 px-5 py-20">
          <h2 className="text-3xl font-bold sm:text-4xl">Dúvidas comuns</h2>
          <Accordion type="single" collapsible className="mt-6">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left text-base font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <p>Controle de estoque, balanço e leitor de código de barras.</p>
        </div>
      </footer>
    </div>
  );
}
