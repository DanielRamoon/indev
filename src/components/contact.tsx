import { ContactForm } from "@/components/contact-form";
import { contact } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Container, Eyebrow, GoldSweep } from "@/components/ui";

const socials = [
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com" },
  { name: "instagram", label: "Instagram", href: "https://www.instagram.com" },
  { name: "github", label: "GitHub", href: "https://github.com" },
];

export function Contact() {
  return (
    <section id="contato" className="relative scroll-mt-24 overflow-hidden py-16 sm:py-24">
      <GoldSweep className="top-0 -left-10" />
      <Container className="relative grid items-start gap-10 lg:grid-cols-[0.86fr_1.14fr]">
        <div>
          <Eyebrow>Vamos conversar?</Eyebrow>
          <h2 className="mt-3 font-display text-3xl leading-tight font-medium tracking-tight text-balance sm:text-5xl">
            Seu próximo grande projeto <span className="text-gold">começa aqui.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted sm:text-base">
            Conte para nós o que você precisa. Nossa equipe está pronta para
            desenvolver a solução ideal para o seu negócio.
          </p>
          <address className="mt-8 flex flex-col gap-3 text-sm not-italic text-foreground/90">
            <a href={contact.phoneHref} className="inline-flex items-center gap-2 hover:text-gold">
              <Icon name="phone" className="size-4 text-gold" />
              {contact.phone}
            </a>
            <a href={contact.emailHref} className="inline-flex items-center gap-2 hover:text-gold">
              <Icon name="mail" className="size-4 text-gold" />
              {contact.email}
            </a>
            <div className="mt-1 flex gap-2">
              {socials.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-gold/30 text-foreground transition hover:border-gold hover:text-gold"
                >
                  <Icon name={item.name} className="size-4" />
                </a>
              ))}
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex size-9 items-center justify-center rounded-full border border-gold/30 text-foreground transition hover:border-gold hover:text-gold"
              >
                <Icon name="phone" className="size-4" />
              </a>
            </div>
          </address>
        </div>
        <ContactForm />
      </Container>
    </section>
  );
}
