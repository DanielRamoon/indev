import { stats } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui";

export function Stats() {
  return (
    <section className="border-y border-gold/15" aria-label="Resultados">
      <Container className="grid grid-cols-2 gap-x-4 gap-y-6 py-6 sm:py-8 lg:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
              <Icon name={item.icon} className="size-[18px]" />
            </span>
            <p className="min-w-0">
              <span className="block font-display text-xl leading-none text-foreground sm:text-2xl">
                {item.value}
              </span>
              <span className="mt-1 block text-xs text-muted sm:text-sm">{item.label}</span>
            </p>
          </div>
        ))}
      </Container>
    </section>
  );
}
