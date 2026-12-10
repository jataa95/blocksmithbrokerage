"use client";

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import type { Photo } from "@/lib/listings";
import { lockScroll } from "./SmoothScroll";

type Gallery = { photos: Photo[]; name: string; open: (index: number) => void };

const GalleryContext = createContext<Gallery | null>(null);

function useGallery() {
  const g = useContext(GalleryContext);
  if (!g) throw new Error("Gallery parts must sit inside <GalleryProvider>");
  return g;
}

/** Holds a property's photos and the lightbox, so the cover and the grid can both open it. */
export function GalleryProvider({
  photos,
  name,
  children,
}: {
  photos: Photo[];
  name: string;
  children: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <GalleryContext.Provider value={{ photos, name, open: setIndex }}>
      {children}
      {index !== null && (
        <Lightbox
          photos={photos}
          name={name}
          index={index}
          onChange={setIndex}
          onClose={() => setIndex(null)}
        />
      )}
    </GalleryContext.Provider>
  );
}

/** The first photo, presented in a framed card, with a strip of the next few photos under it. */
export function ListingCover({ status }: { status: string }) {
  const { photos, name, open } = useGallery();
  const cover = photos[0];
  const strip = photos.slice(1, 5);
  const more = photos.length - 1 - strip.length;

  return (
    <div className="rounded-[32px] bg-ivory p-2.5 shadow-[0_40px_80px_-50px_rgba(22,20,18,0.45)] sm:p-3">
      <button
        type="button"
        onClick={() => open(0)}
        className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-ink/5"
        aria-label={`View all ${photos.length} photos, starting with the ${cover.alt.toLowerCase()}`}
      >
        <Image
          src={cover.src}
          alt={`${name} — ${cover.alt}`}
          fill
          preload
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-[1.04]"
        />
        <span
          className="pointer-events-none absolute inset-3 rounded-[16px] border border-white/40"
          aria-hidden="true"
        />
        <span
          className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent"
          aria-hidden="true"
        />
        <span className="t-micro absolute left-6 top-6 rounded-full bg-white/90 px-3 py-1.5 text-ink backdrop-blur-sm">
          {status}
        </span>
        <span className="absolute bottom-6 left-6 flex items-center gap-3 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-ink transition-transform duration-500 group-hover:-translate-y-0.5">
          View all {photos.length} photos
          <span className="grid size-8 place-items-center rounded-full bg-ink text-white">
            <GridIcon />
          </span>
        </span>
      </button>

      {strip.length > 0 && (
        <ul className="mt-2.5 grid grid-cols-4 gap-2.5 sm:mt-3 sm:gap-3">
          {strip.map((p, i) => {
            const last = i === strip.length - 1 && more > 0;
            return (
              <li key={p.src}>
                <button
                  type="button"
                  onClick={() => open(i + 1)}
                  className="group relative block aspect-square w-full overflow-hidden rounded-[14px] bg-ink/5"
                  aria-label={
                    last
                      ? `View ${more + 1} more photos`
                      : `View photo: ${p.alt}`
                  }
                >
                  <Image
                    src={p.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 11vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.08]"
                  />
                  {last && (
                    <span className="absolute inset-0 grid place-items-center bg-black/55 text-[15px] font-medium text-white">
                      +{more + 1}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/**
 * The rest of the photos in an editorial grid: a repeating rhythm of one large
 * tile, a tall tile and squares, all with rounded corners and the same gaps.
 */
export function PhotoGrid() {
  const { photos, name, open } = useGallery();
  const rest = photos.slice(1);
  // Pattern over every six photos (desktop, 4 columns): large, square, tall, square, square, wide.
  // Groups of five fill whole rows on both the 2- and 4-column grids
  // (one large tile + four small, the large one alternating sides);
  // the leftover tail is sized so the last row ends flush too.
  const full = rest.length - (rest.length % 5);
  const tail = rest.length - full;
  const shape = (i: number) => {
    if (i < full) {
      const big = Math.floor(i / 5) % 2 === 0 ? 0 : 2;
      return i % 5 === big ? "col-span-2 row-span-2" : "";
    }
    if (tail === 1) return "col-span-2 lg:col-span-4";
    if (tail === 2) return "lg:col-span-2";
    if (tail === 3 && i === full) return "col-span-2";
    return "";
  };

  return (
    <ul className="grid auto-rows-[44vw] grid-cols-2 gap-2 [grid-auto-flow:dense] sm:auto-rows-[30vw] sm:gap-3 lg:auto-rows-[clamp(180px,19vw,320px)] lg:grid-cols-4">
      {rest.map((p, i) => (
        <li
          key={p.src}
          className={`${shape(i)} animate-[fadeIn_800ms_var(--ease-out)_both]`}
          style={
            { animationDelay: `${Math.min(i * 60, 600)}ms` } as CSSProperties
          }
        >
          <button
            type="button"
            onClick={() => open(i + 1)}
            className="group relative block size-full overflow-hidden rounded-[20px] bg-ivory"
            aria-label={`View photo ${i + 2} of ${photos.length}: ${p.alt}`}
          >
            <Image
              src={p.src}
              alt={`${name} — ${p.alt}`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.05]"
            />
            <span
              className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15"
              aria-hidden="true"
            />
            <span className="absolute bottom-3 left-3 flex translate-y-2 items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[12px] text-ink opacity-0 transition-[opacity,translate] duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {p.alt}
              <ExpandIcon />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Full-screen viewer: fades between photos, arrows, a thumbnail strip, swipe, and keyboard. */
function Lightbox({
  photos,
  name,
  index,
  onChange,
  onClose,
}: {
  photos: Photo[];
  name: string;
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const n = photos.length;
  const [closing, setClosing] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  // Set when a pointer drag ends, so the click that follows a swipe does not close the viewer.
  const dragged = useRef(false);

  const go = useCallback((i: number) => onChange((i + n) % n), [n, onChange]);
  const close = useCallback(() => {
    setClosing(true);
    setTimeout(onClose, 300);
  }, [onClose]);

  useEffect(() => {
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [index, go, close]);

  useEffect(() => () => lockScroll(false), []);

  // Keep the active thumbnail in view.
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (strip && thumb)
      strip.scrollTo({
        left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2,
        behavior: "smooth",
      });
  }, [index]);

  const onPointerDown = (e: PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    dragged.current = Math.abs(dx) > 10 || Math.abs(e.clientY - s.y) > 10;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y))
      go(index + (dx < 0 ? 1 : -1));
  };

  const photo = photos[index];
  const neighbours = [photos[(index + 1) % n], photos[(index - 1 + n) % n]];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${name} — photo ${index + 1} of ${n}`}
      className={`fixed inset-0 z-[80] flex flex-col bg-night text-white transition-opacity duration-300 ${
        closing ? "opacity-0" : "animate-[lightboxIn_400ms_var(--ease-out)]"
      }`}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <p className="min-w-0 truncate text-[13px] text-white/60">
          <span className="font-serif text-[20px] italic text-gold">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="mx-2 text-white/30">/</span>
          <span className="tabular-nums">{String(n).padStart(2, "0")}</span>
          <span className="ml-4 hidden text-white/80 sm:inline">
            {photo.alt}
          </span>
        </p>
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          autoFocus
          className="btn btn-glass btn-round !size-11"
        >
          <svg
            viewBox="0 0 16 16"
            className="size-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="m3 3 10 10M13 3 3 13" />
          </svg>
        </button>
      </div>

      <div
        className="relative min-h-0 flex-1 touch-pan-y select-none"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onClick={(e) => {
          if (dragged.current) {
            dragged.current = false;
            return;
          }
          if (e.target === e.currentTarget) close();
        }}
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt={`${name} — ${photo.alt}`}
          fill
          sizes="100vw"
          draggable={false}
          className="pointer-events-none object-contain px-2 animate-[photoIn_500ms_var(--ease-out)] sm:px-20"
        />
        {/* Warm the neighbouring photos so stepping through feels instant. */}
        {neighbours.map((p) => (
          <Image
            key={`pre-${p.src}`}
            src={p.src}
            alt=""
            fill
            sizes="100vw"
            className="invisible"
            aria-hidden="true"
          />
        ))}
        {/* .btn sets position: relative, so each arrow sits in its own positioned wrapper. */}
        <div className="absolute left-2 top-1/2 z-10 -translate-y-1/2 sm:left-5">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => go(index - 1)}
            className="btn btn-glass btn-round lightbox-arrow"
          >
            <Chevron className="rotate-180" />
          </button>
        </div>
        <div className="absolute right-2 top-1/2 z-10 -translate-y-1/2 sm:right-5">
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => go(index + 1)}
            className="btn btn-glass btn-round lightbox-arrow"
          >
            <Chevron />
          </button>
        </div>
      </div>

      <p className="px-4 pt-3 text-center text-[13px] text-white/80 sm:hidden">
        {photo.alt}
      </p>
      <div
        ref={stripRef}
        className="flex gap-2 overflow-x-auto px-4 pb-5 pt-4 [scrollbar-width:none] sm:justify-center sm:px-6"
      >
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`Photo ${i + 1}: ${p.alt}`}
            aria-current={i === index}
            className={`relative h-14 w-11 shrink-0 overflow-hidden rounded-[8px] transition-[opacity,outline-color] duration-300 sm:h-16 sm:w-12 ${
              i === index
                ? "opacity-100 outline outline-2 outline-offset-2 outline-gold"
                : "opacity-40 hover:opacity-80"
            }`}
          >
            <Image
              src={p.src}
              alt=""
              fill
              sizes="48px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function GridIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-3.5"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="5" height="5" rx="1" />
      <rect x="9" y="2" width="5" height="5" rx="1" />
      <rect x="2" y="9" width="5" height="5" rx="1" />
      <rect x="9" y="9" width="5" height="5" rx="1" />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9" />
    </svg>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`relative size-5 ${className}`}
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}
