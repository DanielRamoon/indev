"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { Logo } from "@/components/ui";

export function HeaderLogo({ onNavigate }: { onNavigate?: () => void }) {
  const layer = useRef<HTMLSpanElement>(null);
  const shine = useRef<HTMLSpanElement>(null);
  const tilt = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let frame = 0;
    const loop = (time: number) => {
      const idleX = Math.sin(time / 850) * 14;
      const idleY = Math.cos(time / 1100) * 18;
      const x = tilt.current.active ? tilt.current.x : idleX;
      const y = tilt.current.active ? tilt.current.y : idleY;

      if (layer.current) {
        layer.current.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
        layer.current.style.filter = `drop-shadow(${(-y / 5).toFixed(1)}px ${(x / 5).toFixed(1)}px 12px rgba(230,194,122,0.55))`;
      }

      if (shine.current) {
        shine.current.style.transform = `translateX(${(y * 1.6).toFixed(1)}px)`;
        shine.current.style.opacity = tilt.current.active ? "0.9" : "0.55";
      }

      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  const onMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - box.left) / box.width - 0.5;
    const py = (event.clientY - box.top) / box.height - 0.5;
    tilt.current = { x: py * -28, y: px * 34, active: true };
  };

  return (
    <a
      href="#inicio"
      aria-label="inDev, início"
      className="block rounded-md [perspective:680px]"
      onClick={onNavigate}
      onMouseMove={onMove}
      onMouseLeave={() => {
        tilt.current = { x: 0, y: 0, active: false };
      }}
    >
      <span
        ref={layer}
        className="relative block overflow-hidden [transform-style:preserve-3d]"
      >
        <Logo priority />
        <span
          ref={shine}
          className="pointer-events-none absolute inset-y-[-15%] -left-1/3 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent mix-blend-screen"
        />
      </span>
    </a>
  );
}
