"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { brand, heroSlides, heroVideo } from "@/lib/content";
import { getListing } from "@/lib/listings";
import { clamp, useScrollFrame } from "@/hooks/motion";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { ArrowUpRight } from "./Reveal";
import { RippleText } from "./RippleText";
import { lockScroll } from "./SmoothScroll";

const SLIDE_MS = 5200;
/** The preloader never finishes sooner than this, so the count reads as deliberate. */
const MIN_LOAD_MS = 1900;
/** …and never holds the visitor longer than this, however slow the network. */
const MAX_LOAD_MS = 8000;
/** Seconds of film that must be buffered before the window opens. */
const BUFFER_TARGET_S = 6;

type Phase = "loading" | "opening" | "ready";

/**
 * Home hero. The film fills the screen behind the logo, copy and title. On a
 * first visit a dark curtain shows the logo and a gold line that fills with
 * real buffer progress, then lifts to reveal the film already playing.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<Phase>(heroVideo ? "loading" : "ready");
  const [slide, setSlide] = useState(0);
  const listing = heroVideo ? getListing(heroVideo.listing) : undefined;

  // Preloader: fill the gold line against real buffering, then lift the curtain.
  useEffect(() => {
    if (!heroVideo) return;
    const video = videoRef.current;
    let seen = false;
    try {
      seen = sessionStorage.getItem("bs:intro") === "1";
    } catch {}
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) video?.pause();
    if (seen || reduced || !video) {
      setPhase("ready");
      return;
    }

    lockScroll(true);
    const start = performance.now();
    let shown = 0;
    let frame = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const buffered = () => {
      if (video.readyState >= 4) return 1;
      const b = video.buffered;
      if (!b.length) return 0;
      const target = Math.min(
        BUFFER_TARGET_S,
        video.duration || BUFFER_TARGET_S,
      );
      return clamp(b.end(b.length - 1) / target);
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const target =
        elapsed > MAX_LOAD_MS ? 1 : Math.min(elapsed / MIN_LOAD_MS, buffered());
      shown += (target - shown) * 0.07;
      if (target === 1 && shown > 0.995) shown = 1;
      if (barRef.current) barRef.current.style.transform = `scaleX(${shown})`;
      if (shown < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }
      setPhase("opening");
      video.play().catch(() => {});
      timers.push(
        setTimeout(() => {
          setPhase("ready");
          lockScroll(false);
          try {
            sessionStorage.setItem("bs:intro", "1");
          } catch {}
        }, 1700),
      );
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      lockScroll(false);
    };
  }, []);

  // The site-wide film grain greys the footage slightly, so lift it while the hero is on screen.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) root.dataset.hero = "";
      else delete root.dataset.hero;
    });
    io.observe(section);
    return () => {
      io.disconnect();
      delete root.dataset.hero;
    };
  }, []);

  // Photo slideshow fallback when there is no film.
  useEffect(() => {
    if (heroVideo) return;
    const id = setTimeout(
      () => setSlide((i) => (i + 1) % heroSlides.length),
      SLIDE_MS,
    );
    return () => clearTimeout(id);
  }, [slide]);

  // Scroll: the title drifts sideways, the window rises slower than the page.
  useScrollFrame(() => {
    const section = sectionRef.current;
    if (!section) return;
    const h = section.offsetHeight;
    const p = clamp(scrollY / (h * 0.85));
    const title = titleRef.current;
    if (title) {
      const overflow = Math.max(0, title.scrollWidth - innerWidth + 32);
      title.style.transform = `translate3d(${(-p * overflow).toFixed(1)}px,0,0)`;
    }
    if (windowRef.current && phase === "ready") {
      windowRef.current.style.translate = `0 ${(scrollY * 0.18).toFixed(1)}px`;
    }
  });

  return (
    <section
      ref={sectionRef}
      id="top"
      data-phase={phase}
      className="hero relative h-[100svh] min-h-[640px] overflow-hidden bg-night text-white"
    >
      {heroVideo ? (
        <>
          <div ref={windowRef} className="hero-window">
            <div className="hero-window-inner">
              <video
                ref={videoRef}
                className="absolute inset-0 size-full object-cover"
                src={heroVideo.src}
                poster={heroVideo.poster}
                muted
                loop
                playsInline
                autoPlay
                preload="auto"
                aria-label={
                  listing
                    ? `Film of ${listing.name}, ${listing.location}`
                    : "Property film"
                }
              />
              {/* Film plays at its true colour: only light scrims behind the logo and under the copy. */}
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            </div>
          </div>
        </>
      ) : (
        <div className="absolute inset-0">
          {heroSlides.map((src, i) => (
            <div
              key={src}
              className={`slide absolute inset-0 overflow-hidden ${i === slide ? "is-active" : ""}`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="100vw"
                preload={i === 0}
                className="object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/55" />
        </div>
      )}

      {/* Preloader: the logo and a gold line that fills as the film buffers, on a dark
          curtain that lifts away to reveal the film already playing. */}
      {heroVideo && (
        <div
          className="hero-loader pointer-events-none absolute inset-0 z-20 grid place-items-center bg-night"
          aria-hidden="true"
        >
          <div className="hero-loader-inner flex flex-col items-center">
            <Logo className="h-16 sm:h-20" />
            <span className="mt-10 block h-[2px] w-[min(260px,60vw)] overflow-hidden rounded-full bg-white/15">
              <span
                ref={barRef}
                className="block h-full origin-left bg-gold"
                style={{ transform: "scaleX(0)" }}
              />
            </span>
            <p className="t-micro mt-6 text-white/50">{brand.tagline}</p>
          </div>
        </div>
      )}

      {/* Hero UI, revealed once the film has opened. */}
      <div className="hero-ui relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-start justify-between px-4 pt-6 sm:px-6 sm:pt-7">
          <Link href="/" aria-label={`${brand.legalName} — home`}>
            <Logo className="h-11 sm:h-12" />
          </Link>
          <p className="t-micro absolute left-1/2 top-9 hidden -translate-x-1/2 items-center gap-3 text-white/85 md:flex">
            <span className="size-1.5 rounded-full bg-gold" />
            {brand.tagline}
          </p>
        </div>

        <div className="pb-[4vw]">
          <div className="flex items-end justify-between gap-6 px-4 pb-6 sm:px-6">
            <div>
              <p className="max-w-[340px] text-[13px] leading-[1.5] text-white/90 lg:text-[15px]">
                We broker, acquire and lease exceptional homes and commercial
                spaces across Lagos.
              </p>
              <div className="hero-wide-only mt-6 flex-wrap gap-3">
                <Button href="/listings" variant="light">
                  View residences
                </Button>
                <Button href="/contact" variant="glass" plain>
                  Book a viewing
                </Button>
              </div>
            </div>
            {listing && (
              <Link
                href={`/listings/${listing.slug}`}
                className="hero-showing group shrink-0 items-center gap-4 rounded-full border border-white/20 bg-black/40 py-2 pl-2 pr-5 text-white backdrop-blur-md transition-colors duration-500 hover:bg-white hover:text-ink"
              >
                <span className="relative size-11 overflow-hidden rounded-full">
                  <Image
                    src={listing.photos[0].src}
                    alt=""
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </span>
                <span className="text-left">
                  <span className="t-micro block text-gold">
                    Now showing · {listing.ref}
                  </span>
                  <span className="mt-1 block text-[13px]">
                    {listing.name}, {listing.area} · {listing.price}
                  </span>
                </span>
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
          <div ref={titleRef} className="w-max will-change-transform">
            <h1 className="sr-only">Homes of distinction</h1>
            <div
              aria-hidden="true"
              className="hero-title t-hero flex whitespace-nowrap px-4 sm:px-6"
            >
              <RippleText as="span" text="Homes of" />
              <RippleText
                as="span"
                text="distinction"
                className="font-serif normal-case italic tracking-[-0.02em] text-[#d8bf91]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="curve-up absolute -bottom-px left-0 z-10 h-[5vw] w-full bg-white" />
    </section>
  );
}
