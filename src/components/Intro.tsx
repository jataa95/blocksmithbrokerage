"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { lockScroll } from "./SmoothScroll";

/**
 * Brand entrance: the logo on a dark screen, which fades away to reveal the
 * page. Plays once per visit, on whichever page the visitor lands. The home
 * page has the same loader timed to its film (see Hero), so this one stays
 * out of the way there.
 */
export function Intro() {
  const home = usePathname() === "/";
  const [phase, setPhase] = useState<"hidden" | "in" | "out" | "done">(
    "hidden",
  );

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("bs:intro") === "1";
    } catch {}
    const skip =
      home || seen || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const frame = requestAnimationFrame(() => {
      if (skip) {
        setPhase("done");
        return;
      }
      setPhase("in");
      lockScroll(true);
      timers.push(setTimeout(() => setPhase("out"), 1300));
      timers.push(
        setTimeout(() => {
          setPhase("done");
          lockScroll(false);
          try {
            sessionStorage.setItem("bs:intro", "1");
          } catch {}
        }, 2100),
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

  return (
    <div
      aria-hidden="true"
      className={`bs-intro fixed inset-0 z-[90] grid place-items-center bg-night transition-opacity duration-[800ms] ease-[var(--ease-out)] ${
        phase === "out" ? "opacity-0" : ""
      }`}
    >
      <Logo className="h-14 animate-[fadeIn_900ms_var(--ease-out)_backwards] sm:h-16" />
    </div>
  );
}
