"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { INTRO_EVENT } from "@/components/site-intro";

const GoldScene = dynamic(
  () => import("@/components/gold-scene").then((mod) => mod.GoldScene),
  { ssr: false },
);

export function ScrollScene() {
  const scroll = useRef(0);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scroll.current = max > 0 ? window.scrollY / max : 0;
    };
    const sync = () => {
      setEnabled(document.documentElement.dataset.intro !== "playing");
    };

    update();
    sync();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener(INTRO_EVENT, sync);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener(INTRO_EVENT, sync);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <GoldScene scroll={scroll} />
    </div>
  );
}
