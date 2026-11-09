import { footerNav } from "@/lib/content";
import { Container, Logo } from "@/components/ui";

export function Footer() {
  return (
    <footer className="border-t border-gold/15">
      <Container className="flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
        <a href="#inicio" className="rounded-md">
          <Logo size="footer" />
        </a>
        <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted" aria-label="Rodapé">
          {footerNav.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-gold">
              {item.label}
            </a>
          ))}
        </nav>
        <p className="text-sm text-muted">Inovação que conecta.</p>
      </Container>
    </footer>
  );
}
