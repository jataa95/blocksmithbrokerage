"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { brand } from "@/lib/content";
import { lockScroll } from "./SmoothScroll";

/**
 * Brand entrance: a full-screen accent panel whose wordmark letters rise in,
 * then the whole panel lifts away to reveal the page. Plays once per visit,
 * on whichever page the visitor lands. The home page has its own film
 * preloader (see Hero), so this one stays out of the way there.
 */
export function Intro() {
  const home = usePathname() === "/";
  const [phase, setPhase] = useState<"hidden" | "in" | "out" | "done">("hidden");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("bs:intro") === "1";
    } catch {}
    const skip = home || seen || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const frame = requestAnimationFrame(() => {
      if (skip) {
        setPhase("done");
        return;
      }
      setPhase("in");
      lockScroll(true);
      timers.push(setTimeout(() => setPhase("out"), 1500));
      timers.push(
        setTimeout(() => {
          setPhase("done");
          lockScroll(false);
          try {
            sessionStorage.setItem("bs:intro", "1");
          } catch {}
        }, 2600),
      );
    });
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      lockScroll(false);
    };
    // The landing page is fixed for this visit: only the first render matters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (home || phase === "done") return null;

  const letters = [...brand.name.toUpperCase()];
  return (
    <div
      aria-hidden="true"
      className={`bs-intro fixed inset-0 z-[90] flex items-center bg-night text-white transition-transform duration-[1100ms] ease-[cubic-bezier(.76,0,.24,1)] ${
        phase === "out" ? "-translate-y-[calc(100%+7vw)]" : ""
      }`}
    >
      <div className="t-hero flex w-full justify-center whitespace-nowrap px-[2vw] !text-[17vw] !leading-none">
        {letters.map((ch, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.05em]">
            <span
              className={`inline-block transition-transform duration-[900ms] ease-[var(--ease-out)] ${
                phase === "in" || phase === "out" ? "translate-y-0" : "translate-y-full"
              }`}
              style={{ transitionDelay: `${120 + i * 45}ms` } as CSSProperties}
            >
              {ch}
            </span>
          </span>
        ))}
      </div>
      <span className="absolute inset-x-0 bottom-[22%] mx-auto h-px w-[min(40vw,420px)] origin-left animate-[rule_1300ms_var(--ease-out)_both] bg-gold" />
      <div className="curve-down absolute -bottom-[6vw] left-0 h-[6vw] w-full bg-night" />
    </div>
  );
}
