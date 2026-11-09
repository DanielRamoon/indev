import { projects } from "@/lib/content";
import { ProjectDash, ProjectPhone, ProjectSite } from "@/components/mockups";
import { Container, Eyebrow, GoldLink } from "@/components/ui";

const visuals = {
  dash: ProjectDash,
  phone: ProjectPhone,
  site: ProjectSite,
} as const;

export function Portfolio() {
  return (
    <section id="projetos" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-[0.9fr_1fr_1fr_1fr] xl:items-stretch">
          <li className="md:col-span-2 xl:col-span-1">
            <Eyebrow>Portfólio</Eyebrow>
            <h2 className="mt-3 font-display text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
              Projetos que <span className="text-gold">inspiram confiança.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted sm:text-base">
              Conheça alguns dos projetos que já desenvolvemos para empresas de
              diversos segmentos.
            </p>
            <div className="mt-6">
              <GoldLink href="#contato" size="sm">
                Ver mais projetos
              </GoldLink>
            </div>
          </li>
          {projects.map((project) => {
            const Visual = visuals[project.kind];
            return (
              <li
                key={project.name}
                className="flex flex-col overflow-hidden rounded-[1.4rem] border border-gold/15 bg-white/[0.02]"
              >
                <div className="h-52 p-3 sm:h-56">
                  <Visual />
                </div>
                <div className="px-4 pt-1 pb-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">
                    {project.segment}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">{project.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{project.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
