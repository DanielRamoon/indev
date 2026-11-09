"use client";

import { useState } from "react";
import { testimonials } from "@/lib/content";
import { Icon } from "@/components/icons";
import { Eyebrow } from "@/components/ui";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const go = (direction: -1 | 1) => {
    setIndex((value) => (value + direction + testimonials.length) % testimonials.length);
  };

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <Eyebrow>Depoimentos</Eyebrow>
          <h2 className="mt-3 max-w-sm font-display text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
            O que nossos clientes dizem sobre nós.
          </h2>
        </div>
        <div className="flex shrink-0 gap-2 pt-1">
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-gold/30 text-foreground transition hover:border-gold hover:text-gold"
            onClick={() => go(-1)}
            aria-label="Depoimento anterior"
          >
            <Icon name="chevron-left" />
          </button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-gold/30 text-foreground transition hover:border-gold hover:text-gold"
            onClick={() => go(1)}
            aria-label="Próximo depoimento"
          >
            <Icon name="chevron-right" />
          </button>
        </div>
      </div>

      <article
        aria-live="polite"
        className="mt-6 rounded-[1.5rem] border border-gold/15 bg-white/[0.03] p-5 sm:p-6"
      >
        <p className="font-display text-5xl leading-none text-gold/80" aria-hidden="true">
          “
        </p>
        <blockquote className="mt-2 text-sm leading-7 text-foreground/90 sm:text-base">
          {current.quote}
        </blockquote>
        <footer className="mt-6 flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-[#f3d48a] to-[#8d6424] text-sm font-semibold text-[#2a1c08]">
            {current.initials}
          </span>
          <span>
            <span className="block text-sm font-semibold">{current.name}</span>
            <span className="block text-xs text-muted">{current.role}</span>
          </span>
        </footer>
      </article>
    </div>
  );
}
