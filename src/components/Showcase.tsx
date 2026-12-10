"use client";

import Image from "next/image";
import { useRef } from "react";
import { brand } from "@/lib/content";
import { mix, range, stickyProgress, useScrollFrame } from "@/hooks/motion";
import { WordsIn } from "./Reveal";

/** One room per promise: the full-bleed photo changes as each promise rises in. `portrait` is used on phones. */
const scenes = [
  {
    src: "/images/hero-living.webp",
    portrait: "/images/interior-double-height.webp",
    alt: "Double-height living room with a floating staircase and warm cove lighting",
  },
  {
    src: "/images/hero-kitchen.webp",
    portrait: "/images/interior-kitchen.webp",
    alt: "Fitted kitchen with a marble island and backlit glass cabinets",
  },
  {
    src: "/images/hero-lounge.webp",
    portrait: "/images/interior-lounge.webp",
    alt: "Lounge with a feature wall, chandelier and open staircase",
  },
];

/** Smaller photos that float beside the copy before the main photo expands (desktop). */
const floats = ["/images/interior-chandelier.webp", "/images/interior-pool.webp"];

const promises = [
  { title: "Papers you can trust", text: "Title documents shared upfront, for your lawyer to check before you commit." },
  { title: "Only homes that fit", text: "A shortlist built around your budget, area and timing — no wasted viewings." },
  { title: "With you to the keys", text: "Negotiation, paperwork and handover, handled with you at every step." },
];

const GOLD = "#d8bf91";

/**
 * Pinned section: a framed photo grows to full-bleed as you scroll while the
 * copy and two floating photos clear away. Then a headline and three promises
 * rise in, and the room behind changes with each promise.
 */
export function Showcase() {
  const outerRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const scenesRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const floatsRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useScrollFrame(() => {
    const outer = outerRef.current;
    if (!outer || !frameRef.current || !imageRef.current || !copyRef.current || !headRef.current || !itemsRef.current) return;
    const p = stickyProgress(outer);
    const grow = range(p, 0.06, 0.5);
    const e = grow < 0.5 ? 4 * grow ** 3 : 1 - (-2 * grow + 2) ** 3 / 2;
    const wide = innerWidth >= 768;

    // Inset (in % of the viewport) that frames the photo before it expands.
    const top = mix(wide ? 16 : 44, 0, e);
    const bottom = mix(wide ? 16 : 6, 0, e);
    const left = mix(wide ? 2 : 4, 0, e);
    const right = mix(wide ? 54 : 4, 0, e);
    const radius = mix(24, 0, e);
    frameRef.current.style.clipPath = `inset(${top}% ${right}% ${bottom}% ${left}% round ${radius}px)`;
    // Slow push-in the whole way through, so the rooms feel lived in. On phones the frame sits
    // low on the screen, so the photo is lowered into it until it expands.
    const shift = wide ? 0 : mix(24, 0, e);
    imageRef.current.style.transform = `translate3d(0, ${shift}vh, 0) scale(${mix(1.3, 1.02, p)})`;

    const out = range(p, 0.04, 0.24);
    copyRef.current.style.opacity = String(1 - out);
    copyRef.current.style.transform = `translate3d(0, ${-out * 40}px, 0)`;

    // Floating photos drift up at their own pace and clear away as the main photo grows.
    Array.from(floatsRef.current?.children ?? []).forEach((el, i) => {
      const lift = p * innerHeight * (i ? 1.1 : 0.7);
      (el as HTMLElement).style.transform = `translate3d(0, ${-lift}px, 0) rotate(${i ? 4 : -3}deg)`;
      (el as HTMLElement).style.opacity = String(1 - range(p, 0.1, 0.32));
    });

    // Shade the photo only as the text arrives, so the rooms show in full colour until then.
    if (shadeRef.current) shadeRef.current.style.opacity = String(range(p, 0.38, 0.6));
    const h = range(p, 0.46, 0.62);
    headRef.current.style.opacity = String(h);
    headRef.current.style.transform = `translate3d(0, ${(1 - h) * 50}px, 0)`;

    // Promises rise in one after another; the newest is lit, earlier ones rest dimmed,
    // and the room behind changes to that promise's scene.
    const current = p < 0.68 ? 0 : p < 0.76 ? 1 : 2;
    Array.from(itemsRef.current.children).forEach((el, i) => {
      const t = range(p, 0.6 + i * 0.08, 0.72 + i * 0.08);
      (el as HTMLElement).style.opacity = String(t * (i === current ? 1 : 0.45));
      (el as HTMLElement).style.transform = `translate3d(0, ${(1 - t) * 40}px, 0)`;
    });
    Array.from(scenesRef.current?.children ?? []).forEach((el, i) => {
      (el as HTMLElement).style.opacity = i === current ? "1" : "0";
    });
    if (barRef.current) barRef.current.style.transform = `scaleX(${range(p, 0.6, 0.92)})`;
  });

  return (
    <section ref={outerRef} className="relative h-[360vh] bg-white" aria-labelledby="approach-label">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={copyRef} className="absolute inset-x-4 top-[7vh] sm:inset-x-6 md:left-[50%] md:right-[4vw] md:top-[22vh]">
          <p id="approach-label" className="t-label mb-6 flex items-center gap-4 text-accent">
            <span className="h-px w-10 bg-gold" />
            The {brand.name} approach
          </p>
          <WordsIn
            className="t-lead max-w-[620px] text-accent"
            text="Buying a home in Lagos shouldn’t feel like a gamble. We do the legwork — checking papers, vetting homes and negotiating the price — so you only see places worth your time."
          />
        </div>

        <div ref={floatsRef} className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
          <div className="absolute bottom-[10vh] left-[52%] aspect-[3/4] w-[min(15vw,220px)] overflow-hidden rounded-[18px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]">
            <Image src={floats[0]} alt="" fill sizes="220px" className="object-cover" />
          </div>
          <div className="absolute bottom-[4vh] left-[72%] aspect-[3/4] w-[min(12vw,180px)] overflow-hidden rounded-[18px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]">
            <Image src={floats[1]} alt="" fill sizes="180px" className="object-cover" />
          </div>
        </div>

        <div ref={frameRef} className="absolute inset-0 overflow-hidden bg-night will-change-[clip-path]">
          <div ref={imageRef} className="absolute inset-0 will-change-transform">
            <div ref={scenesRef} className="absolute inset-0">
              {scenes.map((scene, i) => (
                <div
                  key={scene.src}
                  className="absolute inset-0 transition-opacity duration-[1100ms] ease-[var(--ease-out)]"
                  style={{ opacity: i ? 0 : 1 }}
                >
                  <Image src={scene.src} alt={scene.alt} fill sizes="100vw" className="hidden object-cover object-[60%_50%] md:block" />
                  <Image src={scene.portrait} alt={scene.alt} fill sizes="100vw" className="object-cover md:hidden" />
                </div>
              ))}
            </div>
          </div>
          <div ref={shadeRef} className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0" />

          <div className="absolute inset-x-0 bottom-0 px-4 pb-8 text-white sm:px-6 sm:pb-10">
            <div ref={headRef} className="opacity-0">
              <p className="t-micro flex items-center gap-3 text-white/80">
                <span className="size-1.5 rounded-full bg-gold" />
                What you can expect
              </p>
              <h2 className="t-display mt-5 max-w-[12ch]">
                From first viewing{" "}
                <em className="t-accent" style={{ color: GOLD }}>
                  to your keys.
                </em>
              </h2>
            </div>

            <div className="relative mt-8 border-t border-white/20 pt-6 sm:mt-12">
              <span
                ref={barRef}
                className="absolute -top-px left-0 h-px w-full origin-left"
                style={{ transform: "scaleX(0)", background: GOLD }}
              />
              <ol ref={itemsRef} className="grid gap-5 sm:grid-cols-3 sm:gap-8">
                {promises.map((item, i) => (
                  <li key={item.title} className="flex gap-4 opacity-0">
                    <span className="font-serif text-[22px] italic leading-none" style={{ color: GOLD }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block text-[16px] font-medium tracking-[-0.01em] sm:text-[18px]">{item.title}</span>
                      <span className="mt-1.5 block max-w-[34ch] text-[13px] leading-relaxed text-white/70 sm:text-[14px]">
                        {item.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
