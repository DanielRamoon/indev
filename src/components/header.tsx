"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { Icon } from "@/components/icons";
import { HeaderLogo } from "@/components/header-logo";
import { GoldLink } from "@/components/ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition ${
        scrolled || open
          ? "border-gold/15 bg-[#0b0a08]/90 backdrop-blur-md"
          : "border-transparent bg-[#0b0a08]/70 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[var(--header)] w-full max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
        <HeaderLogo onNavigate={() => setOpen(false)} />

        <nav className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Principal">
          {nav.map((item) => {
            const id = item.href.slice(1);
            const current = active === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative text-[13px] whitespace-nowrap transition hover:text-gold ${
                  current ? "text-gold" : "text-foreground/80"
                }`}
                aria-current={current ? "true" : undefined}
              >
                {item.label}
                {current ? (
                  <span className="absolute -bottom-2 left-0 h-px w-full bg-gold" />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <GoldLink href="#contato" size="sm">
            Solicitar orçamento
          </GoldLink>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full border border-gold/30 text-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>

      {open ? (
        <div
          id="menu-mobile"
          className="fixed inset-x-0 top-[var(--header)] bottom-0 z-40 overflow-y-auto bg-[#0b0a08]/96 px-5 py-6 backdrop-blur-md lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-3.5 text-lg text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-6" onClick={() => setOpen(false)}>
            <GoldLink href="#contato">Solicitar orçamento</GoldLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
