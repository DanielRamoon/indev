import { values } from "@/lib/content";
import { Icon } from "@/components/icons";
import { OfficeScene } from "@/components/mockups";
import { Container, Eyebrow } from "@/components/ui";

export function About() {
  return (
    <section id="sobre" className="scroll-mt-24 py-16 sm:py-20 lg:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <OfficeScene />
        <div>
          <Eyebrow>Quem somos</Eyebrow>
          <h2 className="mt-3 max-w-lg font-display text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
            Uma empresa de tecnologia feita por pessoas,{" "}
            <span className="text-gold">para pessoas.</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-muted sm:text-base">
            Somos a inDev, uma empresa especializada no desenvolvimento de
            soluções digitais que conectam tecnologia e estratégia para acelerar
            o crescimento do seu negócio.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {values.map((item) => (
              <li
                key={item.title}
                className="flex items-center gap-3 rounded-2xl border border-gold/15 bg-white/[0.03] px-3 py-3"
              >
                <Icon name={item.icon} className="size-5 shrink-0 text-gold" />
                <span className="text-sm leading-5 text-foreground/90">{item.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
