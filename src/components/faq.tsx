import { faqs } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Eyebrow } from "@/components/ui";

export function Faq() {
  return (
    <div id="faq" className="scroll-mt-28 lg:pt-2">
      <Eyebrow>FAQ</Eyebrow>
      <h2 className="mt-3 font-display text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
        Tire suas dúvidas
      </h2>
      <p className="mt-4 max-w-md text-sm leading-7 text-muted sm:text-base">
        Confira as perguntas mais frequentes sobre nossos serviços.
      </p>

      <details className="group mt-8">
        <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full bg-gradient-to-b from-[#f8e4b0] to-[#c8963c] px-5 py-2.5 text-sm font-semibold text-[#3a280f]">
          <span className="group-open:hidden">Acessar FAQ</span>
          <span className="hidden group-open:inline">Fechar FAQ</span>
          <Icon name="arrow" className="size-4 transition group-open:rotate-90" />
        </summary>
        <div className="mt-4 space-y-2">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="rounded-2xl border border-gold/15 bg-white/[0.03] px-4 py-3"
            >
              <summary className="cursor-pointer list-none text-sm font-medium text-foreground">
                {item.question}
              </summary>
              <p className="pt-2 text-sm leading-6 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </details>
    </div>
  );
}
