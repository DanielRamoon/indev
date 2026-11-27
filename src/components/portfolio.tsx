import { projects } from "@/lib/content";
import { DeviceStage } from "@/components/site-preview";
import { Container, Eyebrow, GoldLink } from "@/components/ui";

export function Portfolio() {
  return (
    <section id="projetos" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <div className="max-w-xl">
          <Eyebrow>Portfólio</Eyebrow>
          <h2 className="mt-3 font-display text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
            Projetos que <span className="text-gold">inspiram confiança.</span>
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
            Cada entrega aparece no computador e no celular, do jeito que o
            cliente usa no dia a dia.
          </p>
          <div className="mt-6">
            <GoldLink href="#contato" size="sm">
              Ver mais projetos
            </GoldLink>
          </div>
        </div>

        <ul className="mt-12 space-y-5">
          {projects.map((project, index) => (
            <li
              key={project.name}
              className="overflow-hidden rounded-[1.6rem] border border-gold/15 bg-[#12100d]"
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="grid items-center gap-8 p-5 sm:p-7 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">
                    {project.segment}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium tracking-tight sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-muted sm:text-base">
                    {project.text}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-gold">Visitar site</p>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
                  <DeviceStage
                    label={project.name}
                    url={project.url}
                    host={project.host}
                    shots={"shots" in project ? project.shots : undefined}
                  />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
