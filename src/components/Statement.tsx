"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { stats } from "@/lib/content";
import { ButtonInner } from "./Button";
import { range, useInView, useScrollFrame } from "@/hooks/motion";

type Token = { type: "word"; text: string } | { type: "icon"; src: string };

// Inline photo "pills" sit inside the sentence like illustrations.
const statement: (string | { icon: string })[] = [
  "At Blocsmith, we believe real estate is more than property — it’s about building lasting value, one block at a time.",
  { icon: "/images/interior-chandelier.webp" },
  "Based in Lagos, we connect individuals, families and investors with exceptional homes",
  { icon: "/images/interior-kitchen-island.webp" },
  "and commercial spaces. Guided by trust, transparency and tailored service, we stay with you at every step —",
  { icon: "/images/interior-bath-marble.webp" },
  "whether you’re buying, leasing or investing.",
];

const tokens: Token[] = statement.flatMap<Token>((part) =>
  typeof part === "string"
    ? part.split(" ").map((text) => ({ type: "word" as const, text }))
    : [{ type: "icon" as const, src: part.icon }],
);

export function Statement({ link = true }: { link?: boolean }) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [read, setRead] = useState(0);

  useScrollFrame(() => {
    const el = textRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // Starts filling as the paragraph enters; finishes as its end passes 45% of the viewport.
    const p = range(
      innerHeight * 0.85 - r.top,
      0,
      r.height + innerHeight * 0.4,
    );
    setRead(Math.round(p * tokens.length));
  });

  return (
    <section className="bg-white px-2 pb-[12vw] pt-[8vw] sm:px-4">
      <div className="grid gap-8 px-2 sm:px-2 md:grid-cols-[22%_1fr]">
        <h2 className="t-label flex items-center gap-4 text-ink/70 md:pt-4">
          <span className="h-px w-10 bg-gold" />
          Who we are
        </h2>
        <p ref={textRef} className="t-statement max-w-[1100px]">
          {tokens.map((t, i) =>
            t.type === "word" ? (
              <span key={i}>
                <span className={`reading-word ${i < read ? "is-read" : ""}`}>
                  {t.text}
                </span>{" "}
              </span>
            ) : (
              <span key={i}>
                <span
                  className={`reading-icon ${i < read ? "is-read" : ""}`}
                  aria-hidden="true"
                >
                  <Image
                    src={t.src}
                    alt=""
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </span>{" "}
              </span>
            ),
          )}
        </p>
      </div>

      {/* Bento: three figures and a photo card that leads to the About page. */}
      <div className="mt-[10vw] grid grid-cols-2 gap-2 sm:gap-3 md:mt-[7vw] md:grid-cols-12 md:grid-rows-[minmax(300px,auto)_minmax(260px,auto)]">
        <Stat
          {...stats[0]}
          index="01"
          note="Homes and commercial spaces brokered across Lagos."
          className="col-span-2 min-h-[240px] bg-night text-white md:col-span-7"
          suffixClass="text-gold"
          noteClass="text-white/55"
          delay={0}
        />
        <Stat
          {...stats[1]}
          index="02"
          className="min-h-[200px] bg-ivory text-ink md:col-span-4"
          suffixClass="text-gold"
          noteClass="text-ink/55"
          delay={120}
        />
        <Stat
          {...stats[2]}
          index="03"
          stars
          className="min-h-[200px] bg-gold text-ink md:col-span-3"
          suffixClass="text-ink/50"
          noteClass="text-ink/60"
          delay={240}
        />

        <div
          className={`${link ? "btn-host" : ""} group relative col-span-2 min-h-[380px] overflow-hidden rounded-[24px] bg-night text-white md:col-span-5 md:col-start-8 md:row-span-2 md:row-start-1 md:min-h-0`}
        >
          <Image
            src="/images/interior-double-height.webp"
            alt=""
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/40" />
          <div className="relative flex h-full flex-col justify-between p-5 sm:p-7">
            <p className="t-micro flex items-center gap-3 text-white/80">
              <span className="size-1.5 rounded-full bg-gold" />
              Lagos, Nigeria
            </p>
            <div>
              <p className="t-lead max-w-[17ch]">
                From the first viewing to the final keys,{" "}
                <em className="t-accent">one trusted partner.</em>
              </p>
              {link && (
                <Link href="/about" className="btn btn-light mt-6">
                  <ButtonInner>About Blocsmith</ButtonInner>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({
  value,
  suffix,
  label,
  index,
  note,
  stars = false,
  className,
  suffixClass,
  noteClass,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  index: string;
  note?: string;
  stars?: boolean;
  className: string;
  suffixClass: string;
  noteClass: string;
  delay: number;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 1
      : 1600;
    let frame = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      setN(Math.round(value * (1 - Math.pow(1 - t, 4))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, delay]);

  return (
    <div
      ref={ref}
      className={`stat-card flex flex-col justify-between rounded-[24px] p-5 sm:p-7 ${inView ? "is-in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="t-label">{label}</p>
        <span className={`t-micro ${noteClass}`}>({index})</span>
      </div>
      <div>
        {stars && (
          <p
            className="mb-3 flex gap-1 text-[13px] text-ink"
            aria-label="Five stars"
          >
            {"★★★★★"}
          </p>
        )}
        <p className="stat-figure tabular-nums">
          {n}
          <span className={`font-serif font-normal italic ${suffixClass}`}>
            {suffix}
          </span>
        </p>
        {note && (
          <p
            className={`mt-3 max-w-[30ch] text-[13px] leading-snug ${noteClass}`}
          >
            {note}
          </p>
        )}
      </div>
    </div>
  );
}
