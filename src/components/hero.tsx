import { LaptopGlobe } from "@/components/mockups";
import { contact } from "@/lib/content";
import { Container, Eyebrow, GhostLink, GoldLink, GoldSweep } from "@/components/ui";

export function Hero() {
  return (
    <section id="inicio" className="relative scroll-mt-24 overflow-hidden pt-10 pb-8 sm:pt-16 sm:pb-12">
      <GoldSweep className="top-8 -right-10 opacity-80" />
      <div className="pointer-events-none absolute -top-24 right-0 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(230,194,122,0.14),transparent_68%)]" />
      <Container className="relative grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div>
          <Eyebrow>Inovação · Tecnologia · Resultados</Eyebrow>
          <h1 className="mt-4 max-w-xl font-display text-[2.35rem] leading-[1.12] font-medium tracking-tight text-balance sm:text-5xl lg:text-[3.35rem]">
            Transformamos ideias em soluções digitais que{" "}
            <span className="text-gold">impulsionam negócios.</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted sm:text-base">
            Desenvolvemos softwares, sistemas e plataformas digitais sob medida
            para empresas que buscam inovação, eficiência e crescimento.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <GoldLink href="#solucoes">Conheça nossas soluções</GoldLink>
            <GhostLink href={contact.whatsapp}>Fale com um especialista</GhostLink>
          </div>
        </div>
        <LaptopGlobe />
      </Container>
    </section>
  );
}
