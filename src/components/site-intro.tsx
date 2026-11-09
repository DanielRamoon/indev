"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { Logo } from "@/components/ui";

const INTRO_SEEN_KEY = "indev-intro-seen";
export const INTRO_EVENT = "indev-intro-change";

function publishIntro(state: "playing" | "done") {
  document.documentElement.dataset.intro = state;
  window.dispatchEvent(new Event(INTRO_EVENT));
}

export function SiteIntro() {
  const [phase, setPhase] = useState<"in" | "out" | "done">("done");

  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(INTRO_SEEN_KEY) === "1") return;
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Sem armazenamento, a apresentação segue nesta visita.
    }
    publishIntro("playing");
    setPhase("in");
  }, []);

  useEffect(() => {
    if (phase !== "in") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => setPhase("out"), reduced ? 900 : 3400);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setPhase("out");
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "out") return;
    document.body.style.overflow = "";
    const timer = window.setTimeout(() => {
      publishIntro("done");
      setPhase("done");
    }, 700);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className={phase === "out" ? "intro-screen intro-screen-out" : "intro-screen"}
      role="dialog"
      aria-modal="true"
      aria-label="Apresentação da inDev"
      onClick={() => setPhase("out")}
    >
      <div className="intro-stage">
        <span className="intro-ring intro-ring-c" />
        <span className="intro-ring intro-ring-a" />
        <span className="intro-ring intro-ring-b" />
        <div className="intro-logo">
          <Logo size="splash" priority />
        </div>
        <p className="intro-caption">Inovação que conecta</p>
        <div className="intro-bar" aria-hidden="true">
          <span />
        </div>
      </div>
      <button
        type="button"
        className="intro-enter"
        onClick={() => setPhase("out")}
      >
        Entrar
      </button>
    </div>
  );
}
