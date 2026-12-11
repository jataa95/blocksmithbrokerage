"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { brand, phoneHref, nav } from "@/lib/content";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { ArrowUpRight } from "./Reveal";
import { lockScroll } from "./SmoothScroll";

/** Floating capsule menu button plus the full-screen navigation it opens. */
export function Menu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          // Open on the current page's preview.
          if (!open)
            setActive(
              Math.max(
                0,
                nav.findIndex((n) => n.href === pathname),
              ),
            );
          setOpen(!open);
        }}
        aria-expanded={open}
        aria-controls="navigation"
        className="group fixed right-4 top-4 z-[70] flex h-12 items-center gap-3.5 rounded-full bg-white pl-5 pr-1.5 text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.06] transition-[scale] duration-300 active:scale-[0.97] sm:right-6 sm:top-5"
      >
        <span className="relative grid">
          <span
            className={`t-micro col-start-1 row-start-1 transition-[opacity,transform] duration-500 ${open ? "-translate-y-2 opacity-0" : ""}`}
          >
            Menu
          </span>
          <span
            className={`t-micro col-start-1 row-start-1 transition-[opacity,transform] duration-500 ${open ? "" : "translate-y-2 opacity-0"}`}
          >
            Close
          </span>
        </span>
        <span
          className="grid size-9 place-items-center rounded-full bg-ink text-white transition-colors duration-500 group-hover:bg-gold group-hover:text-ink"
          aria-hidden="true"
        >
          <span className="relative block h-3 w-4">
            <span
              className={`absolute left-0 top-[3px] h-px w-4 bg-current transition-transform duration-[620ms] ease-[var(--ease-spring)] ${
                open
                  ? "translate-y-[2.5px] rotate-45"
                  : "group-hover:translate-x-[2px]"
              }`}
            />
            <span
              className={`absolute left-0 top-[8px] h-px w-4 bg-current transition-transform duration-[620ms] ease-[var(--ease-spring)] ${
                open
                  ? "-translate-y-[2.5px] -rotate-45"
                  : "group-hover:-translate-x-[2px]"
              }`}
            />
          </span>
        </span>
        <span className="sr-only">
          {open ? "Close navigation" : "Open navigation"}
        </span>
      </button>

      <div
        id="navigation"
        className={`fixed inset-0 z-[60] transition-[visibility] duration-1000 ${open ? "visible" : "invisible delay-700"}`}
        aria-hidden={!open}
        inert={!open}
      >
        {/* Dark curtain that drops from the top with a rounded leading edge. */}
        <div
          className={`menu-panel absolute inset-0 overflow-y-auto bg-night text-white ${open ? "is-open" : ""}`}
        >
          <div className="flex min-h-full flex-col px-4 pb-6 pt-5 sm:px-6 sm:pb-8">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              aria-label={`${brand.legalName} — home`}
              className="menu-fade self-start"
              style={{ "--d": "250ms" } as CSSProperties}
            >
              <Logo className="h-10 sm:h-11" />
            </Link>

            <div className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-12 lg:gap-6">
              <nav aria-label="Main" className="lg:col-span-7">
                <ul className="menu-list border-t border-white/10">
                  {nav.map((item, i) => {
                    const current = pathname === item.href;
                    return (
                      <li key={item.href} className="border-b border-white/10">
                        <Link
                          href={item.href}
                          aria-current={current ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          onPointerEnter={() => setActive(i)}
                          onFocus={() => setActive(i)}
                          className="menu-link group/link flex items-center gap-5 py-2.5 sm:gap-8 sm:py-3"
                        >
                          <span className="w-8 shrink-0 font-serif text-[18px] italic text-gold sm:text-[22px]">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="block flex-1 overflow-hidden">
                            <span
                              className="menu-label block font-display text-[clamp(34px,min(5vw,7vh),88px)] font-medium leading-[1.02] tracking-[-0.04em]"
                              style={
                                { "--d": `${150 + i * 55}ms` } as CSSProperties
                              }
                            >
                              {item.label}
                            </span>
                          </span>
                          {current && (
                            <span className="t-micro hidden rounded-full border border-white/25 px-3 py-1.5 text-white/70 sm:block">
                              You are here
                            </span>
                          )}
                          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/[0.06] transition-colors duration-500 group-hover/link:bg-gold group-hover/link:text-ink">
                            <ArrowUpRight className="size-4 transition-transform duration-500 ease-[var(--ease-spring)] group-hover/link:rotate-45" />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Preview of the hovered page, in an arched frame. */}
              <div
                className="menu-fade relative hidden justify-self-end lg:col-span-5 lg:block"
                style={{ "--d": "350ms" } as CSSProperties}
                aria-hidden="true"
              >
                <div className="relative aspect-[3/4] h-[min(56vh,600px)] overflow-hidden rounded-[50%_50%_20px_20px/36%_36%_20px_20px] bg-white/5">
                  {nav.map((item, i) => (
                    <Image
                      key={item.href}
                      src={item.image}
                      alt=""
                      fill
                      sizes="30vw"
                      className={`object-cover transition-[opacity,scale] duration-[1000ms] ease-[var(--ease-out)] ${
                        active === i
                          ? "scale-100 opacity-100"
                          : "scale-110 opacity-0"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-4 flex items-baseline justify-between gap-4 text-[13px] text-white/60">
                  <span className="font-serif text-[18px] italic text-gold">
                    {String(active + 1).padStart(2, "0")}
                  </span>
                  <span>{nav[active].label}</span>
                </p>
              </div>
            </div>

            <div
              className="menu-fade grid gap-6 border-t border-white/10 pt-6 text-[13px] sm:grid-cols-[1fr_1fr_auto] sm:items-end"
              style={{ "--d": "450ms" } as CSSProperties}
            >
              <div>
                <p className="t-micro text-white/40">Talk to us</p>
                <a
                  href={`mailto:${brand.email}`}
                  className="footer-link mt-3 inline-block text-white/85"
                >
                  {brand.email}
                </a>
                {phoneHref && (
                  <>
                    <br />
                    <a
                      href={phoneHref}
                      className="footer-link mt-1 inline-block text-white/85"
                    >
                      {brand.phone}
                    </a>
                  </>
                )}
              </div>
              <div>
                <p className="t-micro text-white/40">Office</p>
                <p className="mt-3 text-white/85">{brand.address}</p>
              </div>
              <Button
                href="/contact"
                variant="light"
                className="justify-self-start sm:justify-self-end"
                onClick={() => setOpen(false)}
              >
                Book a viewing
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
