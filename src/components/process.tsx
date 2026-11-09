import { steps } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Container, Eyebrow } from "@/components/ui";

export function Process() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="processo-titulo">
      <Container className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div>
          <Eyebrow>Nosso processo</Eyebrow>
          <h2
            id="processo-titulo"
            className="mt-3 font-display text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl"
          >
            Um processo eficiente para transformar ideias em realidade.
          </h2>
        </div>
        <ol className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              {index < steps.length - 1 ? (
                <span className="absolute top-5 left-12 hidden h-px w-[calc(100%-2rem)] bg-gold/25 lg:block" />
              ) : null}
              <span className="relative flex size-11 items-center justify-center rounded-full border border-gold/40 bg-[#0b0a08] text-gold">
                <Icon name={step.icon} className="size-[18px]" />
              </span>
              <p className="mt-4 text-sm font-semibold text-foreground">
                <span className="mr-1.5 text-gold">{index + 1}</span>
                {step.title}
              </p>
              <p className="mt-1 text-sm leading-6 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
