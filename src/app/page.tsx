import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Portfolio } from "@/components/portfolio";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { Solutions } from "@/components/solutions";
import { Stats } from "@/components/stats";
import { Testimonials } from "@/components/testimonials";
import { Container } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Solutions />
        <Portfolio />
        <Process />
        <section className="py-16 sm:py-20" aria-label="Depoimentos e perguntas">
          <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <Testimonials />
            <Faq />
          </Container>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
