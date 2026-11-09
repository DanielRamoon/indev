import { technologies } from "@/lib/content";
import { SolutionBoards } from "@/components/mockups";
import { Container, Eyebrow, GoldLink, GoldSweep } from "@/components/ui";

export function Solutions() {
  return (
    <section id="solucoes" className="relative scroll-mt-24 overflow-hidden py-16 sm:py-24">
      <GoldSweep className="-bottom-6 -left-16 opacity-70" />
      <Container className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <SolutionBoards />
          <ul className="mt-4 flex flex-wrap gap-2">
            {technologies.map((item) => (
              <li
                key={item}
                className="rounded-full border border-gold/20 px-3 py-1 text-xs text-foreground/80"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="order-1 lg:order-2">
          <Eyebrow>Nossas soluções</Eyebrow>
          <h2 className="mt-3 font-display text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
            Tecnologia que entrega <span className="text-gold">resultados reais.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted sm:text-base">
            Desenvolvemos soluções e produtos que simplificam processos,
            otimizam operações e geram valor para o seu negócio.
          </p>
          <div className="mt-6">
            <GoldLink href="#projetos" size="sm">
              Conheça nossas soluções
            </GoldLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
