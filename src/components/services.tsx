import { services } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Container, Eyebrow, GoldLink } from "@/components/ui";

export function Services() {
  return (
    <section id="servicos" className="scroll-mt-24 py-16 sm:py-20">
      <Container className="grid items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <Eyebrow>Nossos serviços</Eyebrow>
          <h2 className="mt-3 font-display text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
            Soluções completas para o seu negócio.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted sm:text-base">
            Do planejamento à entrega, oferecemos um portfólio completo de
            serviços em tecnologia.
          </p>
          <div className="mt-6">
            <GoldLink href="#contato" size="sm">
              Conheça todos os serviços
            </GoldLink>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <li
              key={service.title}
              className="rounded-2xl border border-gold/15 bg-white/[0.025] p-4 transition hover:border-gold/40 sm:p-5"
            >
              <span className="flex size-11 items-center justify-center rounded-xl border border-gold/30 text-gold">
                <Icon name={service.icon} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">{service.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">{service.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
