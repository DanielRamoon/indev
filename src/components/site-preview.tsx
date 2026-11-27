"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Shots = {
  desktop: string;
  mobile: string;
};

export function DeviceStage({
  label,
  url,
  host,
  shots,
}: {
  label: string;
  url: string;
  host: string;
  shots?: Shots;
}) {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[250px] w-full max-w-[540px] sm:h-[300px]">
      <div className="absolute top-0 left-0 flex h-[200px] w-[78%] flex-col overflow-hidden rounded-xl border border-gold/30 bg-white shadow-[0_24px_50px_rgba(0,0,0,0.35)] sm:h-[236px]">
        <div className="flex shrink-0 items-center gap-2 border-b border-black/10 bg-[#17140f] px-3 py-2">
          <span className="size-2 rounded-full bg-[#c46b5a]" />
          <span className="size-2 rounded-full bg-[#d2a24a]" />
          <span className="size-2 rounded-full bg-[#6f9a62]" />
          <span className="ml-1 truncate rounded-full bg-black/30 px-2 py-0.5 text-[10px] text-white/55">
            {host}
          </span>
        </div>
        <Preview
          src={url}
          image={shots?.desktop}
          layoutWidth={1280}
          label={`Prévia de ${label} no computador`}
        />
      </div>

      <div className="absolute right-0 bottom-0 w-[31%] min-w-[104px] max-w-[148px] rounded-[1.35rem] border border-[#e6c27a]/40 bg-[#1a1612] p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
        <div className="overflow-hidden rounded-[1.05rem] bg-white">
          <div className="mx-auto mt-1.5 h-1 w-8 rounded-full bg-black/15" />
          <div className="h-[148px] sm:h-[176px]">
            <Preview
              src={url}
              image={shots?.mobile}
              layoutWidth={390}
              label={`Prévia de ${label} no celular`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Preview({
  src,
  image,
  layoutWidth,
  label,
}: {
  src: string;
  image?: string;
  layoutWidth: number;
  label: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = frame.current;
    if (!node) return;

    const measure = () => {
      const next = node.clientWidth / layoutWidth;
      if (next > 0) setScale(next);
    };
    const seen = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) setVisible(true);
    }, { rootMargin: "240px" });

    measure();
    const resized = new ResizeObserver(measure);
    resized.observe(node);
    seen.observe(node);
    return () => {
      resized.disconnect();
      seen.disconnect();
    };
  }, [layoutWidth]);

  return (
    <div ref={frame} className="relative h-full min-h-0 w-full overflow-hidden bg-[#f4f1ea]">
      {image ? (
        <Image src={image} alt={label} fill sizes="480px" className="object-cover object-top" />
      ) : (
        visible &&
        scale > 0 && (
          <iframe
            src={src}
            title={label}
            tabIndex={-1}
            loading="lazy"
            className="pointer-events-none absolute top-0 left-0 border-0"
            style={{
              width: layoutWidth,
              height: 1100,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          />
        )
      )}
    </div>
  );
}
