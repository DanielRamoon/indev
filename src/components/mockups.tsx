import { Logo } from "@/components/ui";
import { Icon } from "@/components/icons";

const globeDots = buildGlobe();

function buildGlobe() {
  const dots: { cx: number; cy: number; r: number; o: number }[] = [];
  const count = 640;

  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / (count - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = index * 2.399963229728653;
    const x = Math.cos(theta) * ring;
    const z = Math.sin(theta) * ring;
    if (z < 0.05) continue;

    dots.push({
      cx: 50 + x * 32,
      cy: 50 + y * 32,
      r: 0.38 + z * 0.55,
      o: 0.28 + z * 0.72,
    });
  }

  return dots;
}

function Chip({
  name,
  className,
}: {
  name: string;
  className: string;
}) {
  return (
    <div
      className={`absolute z-10 flex size-11 items-center justify-center rounded-2xl border border-gold/35 bg-[#14110d]/90 text-gold shadow-[0_12px_40px_rgba(230,194,122,0.16)] backdrop-blur-sm sm:size-12 ${className}`}
    >
      <Icon name={name} className="size-5" />
    </div>
  );
}

export function LaptopGlobe() {
  return (
    <div className="relative mx-auto w-full max-w-xl px-6 py-8 sm:px-10">
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(230,194,122,0.2),transparent_68%)]" />
      <Chip name="code" className="top-[6%] left-[4%]" />
      <Chip name="cloud" className="top-[2%] right-[2%]" />
      <Chip name="chart" className="top-[48%] left-0" />
      <Chip name="shield" className="top-[42%] right-0" />

      <div className="relative mx-auto w-[82%]">
        <div className="rounded-[1.2rem] border border-[#a48455]/45 bg-gradient-to-b from-[#3a332b] to-[#16130f] p-[7px] shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.85rem] bg-[#07080d]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
              <defs>
                <radialGradient id="globe-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#f3dfab" stopOpacity="0.35" />
                  <stop offset="70%" stopColor="#e6c27a" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="50" cy="50" r="34" fill="url(#globe-glow)" />
              <ellipse cx="50" cy="50" rx="33" ry="13" fill="none" stroke="#e6c27a" strokeOpacity="0.35" />
              <ellipse cx="50" cy="50" rx="13" ry="33" fill="none" stroke="#e6c27a" strokeOpacity="0.28" />
              <circle cx="50" cy="50" r="33" fill="none" stroke="#e6c27a" strokeOpacity="0.45" />
              {globeDots.map((dot, index) => (
                <circle
                  key={index}
                  cx={dot.cx}
                  cy={dot.cy}
                  r={dot.r}
                  fill="#f0d7a2"
                  opacity={dot.o}
                />
              ))}
            </svg>
          </div>
        </div>
        <div className="mx-auto h-3 w-full rounded-b-xl bg-gradient-to-b from-[#7a6d5e] to-[#241e18]" />
        <div className="mx-auto h-1.5 w-2/5 rounded-b-md bg-[#120f0c]" />
      </div>
    </div>
  );
}

export function OfficeScene() {
  return (
    <div className="relative aspect-[16/11] overflow-hidden rounded-[1.6rem] border border-gold/20 bg-[#12100c] shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(243,214,160,0.18),transparent_32%),linear-gradient(180deg,#2a241c_0%,#0e0c0a_72%)]" />
      <div className="absolute top-[12%] left-[8%] h-16 w-10 rounded-sm bg-gradient-to-b from-amber-100/25 to-transparent blur-[1px]" />
      <div className="absolute top-[12%] left-1/2 -translate-x-1/2 drop-shadow-[0_16px_30px_rgba(0,0,0,0.45)]">
        <Logo size="wall" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#1a140f] via-[#241c15] to-transparent" />
      <div className="absolute bottom-[16%] left-[7%] flex w-[46%] flex-col gap-1.5 rounded-t-lg border border-white/10 bg-[#0c1014] p-2.5 shadow-xl">
        <span className="h-1.5 w-10 rounded-full bg-emerald-400/80" />
        <span className="h-1 w-[78%] rounded-full bg-white/70" />
        <span className="h-1 w-[62%] rounded-full bg-gold/80" />
        <span className="h-1 w-[70%] rounded-full bg-sky-300/70" />
        <span className="h-1 w-[40%] rounded-full bg-white/40" />
      </div>
      <div className="absolute right-[10%] bottom-[18%] flex w-[34%] flex-col gap-1.5 rounded-t-lg border border-white/10 bg-[#10141a] p-2.5 shadow-xl">
        <span className="h-8 rounded-sm bg-gradient-to-t from-gold/10 to-gold/50" />
        <span className="h-1 w-3/4 rounded-full bg-white/50" />
        <span className="h-1 w-1/2 rounded-full bg-white/30" />
      </div>
      <div className="absolute right-[7%] bottom-[14%] h-10 w-3 rounded-full bg-[#3d5c45]" />
    </div>
  );
}

function WindowChrome({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="size-2 rounded-full bg-[#c46b5a]" />
      <span className="size-2 rounded-full bg-[#d2a24a]" />
      <span className="size-2 rounded-full bg-[#6f9a62]" />
      <span className="ml-2 truncate text-[10px] tracking-wide text-white/45 uppercase">
        {title}
      </span>
    </div>
  );
}

export function SolutionBoards() {
  return (
    <div id="tecnologias" className="grid scroll-mt-28 grid-cols-1 gap-3 sm:grid-cols-[1.25fr_0.85fr] sm:gap-4">
      <article className="rounded-2xl border border-gold/20 bg-[#12100d]/90 p-3 shadow-[0_18px_50px_rgba(0,0,0,0.28)] sm:row-span-2 sm:p-4">
        <WindowChrome title="Receita · Next.js" />
        <p className="mt-4 font-display text-2xl text-gold sm:text-3xl">+32%</p>
        <p className="text-xs text-muted">crescimento no trimestre</p>
        <svg viewBox="0 0 320 150" className="mt-2 h-auto w-full" aria-hidden="true">
          <defs>
            <linearGradient id="area-main" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e6c27a" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#e6c27a" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[36, 78, 118].map((y) => (
            <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="rgba(230,194,122,0.14)" />
          ))}
          <path
            d="M0 112C40 110 58 86 92 84C126 82 146 104 176 68C206 32 236 46 262 40C286 35 304 22 320 16V150H0Z"
            fill="url(#area-main)"
          />
          <path
            d="M0 112C40 110 58 86 92 84C126 82 146 104 176 68C206 32 236 46 262 40C286 35 304 22 320 16"
            fill="none"
            stroke="#e6c27a"
            strokeWidth="2.5"
          />
        </svg>
      </article>
      <article className="rounded-2xl border border-gold/20 bg-[#12100d]/90 p-3 sm:p-4">
        <WindowChrome title="Eficiência" />
        <div className="mt-3 flex items-center gap-3">
          <svg viewBox="0 0 36 36" className="size-14 shrink-0" aria-hidden="true">
            <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(230,194,122,0.18)" strokeWidth="4" />
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke="#e6c27a"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="32 100"
              pathLength="100"
              transform="rotate(-90 18 18)"
            />
          </svg>
          <div>
            <p className="font-display text-xl text-foreground">32%</p>
            <p className="text-[11px] text-muted">processos automatizados</p>
          </div>
        </div>
      </article>
      <article className="rounded-2xl border border-gold/20 bg-[#12100d]/90 p-3 sm:p-4">
        <WindowChrome title="Node.js" />
        <div className="mt-3 flex h-16 items-end gap-1.5">
          {[40, 65, 48, 80, 58, 92, 70].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-sm bg-gradient-to-t from-[#8d6424] to-[#f0d7a2]"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </article>
    </div>
  );
}

export function ProjectDash() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-gold/15 bg-[#100e0c] p-3">
      <WindowChrome title="Aurora" />
      <svg viewBox="0 0 280 120" className="mt-3 w-full" aria-hidden="true">
        <path
          d="M0 90C30 88 50 60 80 62C110 64 130 40 160 36C190 32 210 50 240 28C258 16 270 18 280 12"
          fill="none"
          stroke="#e6c27a"
          strokeWidth="2.4"
        />
        <path
          d="M0 90C30 88 50 60 80 62C110 64 130 40 160 36C190 32 210 50 240 28C258 16 270 18 280 12V120H0Z"
          fill="rgba(230,194,122,0.14)"
        />
      </svg>
      <div className="mt-auto grid grid-cols-3 gap-2 pt-3 text-[10px] text-muted">
        <span>Vendas</span>
        <span>Meta</span>
        <span className="text-gold">+18%</span>
      </div>
    </div>
  );
}

export function ProjectPhone() {
  return (
    <div className="flex h-full items-center justify-center rounded-2xl border border-gold/15 bg-[radial-gradient(circle_at_50%_20%,rgba(230,194,122,0.16),transparent_45%),#100e0c] p-4">
      <div className="w-[46%] max-w-[148px] rounded-[1.4rem] border border-[#d7c4a2]/30 bg-[#0c0b09] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
        <div className="rounded-[1.1rem] bg-[#16130f] px-2.5 py-3">
          <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-white/20" />
          <p className="text-center font-display text-sm text-gold">inDev</p>
          <p className="mt-2 text-center text-[9px] tracking-wider text-white/50 uppercase">
            Norte Pay
          </p>
          <div className="mt-3 space-y-1.5">
            <div className="rounded-lg bg-white/5 px-2 py-1.5">
              <p className="text-[9px] text-white/45">Saldo</p>
              <p className="text-xs text-foreground">R$ 48.920</p>
            </div>
            <div className="h-8 rounded-lg bg-gradient-to-r from-gold/20 to-transparent" />
            <div className="rounded-full bg-gradient-to-b from-[#f8e4b0] to-[#c8963c] py-1 text-center text-[9px] font-semibold text-[#3a280f]">
              Transferir
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectSite() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-gold/15 bg-[#100e0c] p-3">
      <WindowChrome title="horizonte.com.br" />
      <div className="mt-3 overflow-hidden rounded-lg border border-white/10">
        <div className="flex items-center justify-between bg-[#1a160f] px-2 py-1.5">
          <span className="font-display text-[11px] text-gold">Horizonte</span>
          <span className="h-1.5 w-10 rounded-full bg-white/20" />
        </div>
        <div className="space-y-1.5 bg-[#0c1218] p-2">
          <div className="h-8 rounded bg-gradient-to-r from-[#243044] to-[#101820]" />
          <div className="grid grid-cols-3 gap-1">
            <span className="h-6 rounded bg-white/10" />
            <span className="h-6 rounded bg-gold/25" />
            <span className="h-6 rounded bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}
