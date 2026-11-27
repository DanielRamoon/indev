import Image from "next/image";
import { useId, type ReactNode } from "react";
import { Icon } from "@/components/icons";

const logoSizes = {
  header: "h-11 w-[6.7rem] sm:h-[3.35rem] sm:w-[8.05rem]",
  footer: "h-[4.5rem] w-[10.8rem]",
  wall: "h-16 w-[9.6rem] sm:h-20 sm:w-[12rem]",
  splash: "h-24 w-[14.4rem] sm:h-32 sm:w-[19.2rem]",
} as const;

export function Logo({
  size = "header",
  priority = false,
}: {
  size?: keyof typeof logoSizes;
  priority?: boolean;
}) {
  return (
    <span className={`relative block shrink-0 overflow-hidden ${logoSizes[size]}`}>
      <Image
        src="/images/logo.indev.png"
        alt="inDev, soluções tecnológicas"
        fill
        priority={priority}
        loading={size === "footer" ? "lazy" : "eager"}
        sizes={size === "header" ? "140px" : "220px"}
        className="object-cover object-[53%_48%]"
      />
    </span>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1180px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold uppercase sm:text-xs">
      {children}
    </p>
  );
}

export const goldButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#f8e4b0] to-[#c8963c] font-semibold text-[#3a280f] shadow-[0_10px_28px_rgba(200,150,60,0.22)] transition hover:brightness-105 disabled:cursor-wait disabled:opacity-70";

export function GoldLink({
  href,
  children,
  size = "md",
}: {
  href: string;
  children: ReactNode;
  size?: "sm" | "md";
}) {
  const sizing =
    size === "sm" ? "px-4 py-2 text-[13px]" : "px-5 py-2.5 text-sm";

  return (
    <a
      href={href}
      className={`${goldButtonClass} ${sizing}`}
    >
      {children}
      <Icon name="arrow" className="size-4" />
    </a>
  );
}

export function GhostLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="inline-flex items-center justify-center rounded-full border border-gold/40 px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-gold/10"
    >
      {children}
    </a>
  );
}

export function GoldSweep({ className = "" }: { className?: string }) {
  const rawId = useId().replace(/:/g, "");

  return (
    <svg
      className={`pointer-events-none absolute h-40 w-[140%] max-w-none ${className}`}
      viewBox="0 0 1440 200"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M-40 130C180 40 380 190 680 110C980 30 1160 160 1500 80"
        stroke={`url(#${rawId})`}
        strokeWidth="1.4"
      />
      <path
        d="M-40 160C220 80 440 210 740 140C1040 70 1200 180 1500 120"
        stroke={`url(#${rawId})`}
        strokeWidth="1"
        opacity="0.45"
      />
      <defs>
        <linearGradient
          id={rawId}
          x1="0"
          y1="0"
          x2="1440"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#e6c27a" stopOpacity="0" />
          <stop offset="0.4" stopColor="#e6c27a" stopOpacity="0.9" />
          <stop offset="0.62" stopColor="#f6e7c2" stopOpacity="1" />
          <stop offset="1" stopColor="#e6c27a" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
