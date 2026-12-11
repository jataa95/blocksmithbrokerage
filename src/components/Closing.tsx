"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { brand, phoneHref, nav } from "@/lib/content";
import { sendEnquiry } from "@/lib/enquiry";
import { latestListings } from "@/lib/listings";
import { useInView } from "@/hooks/motion";
import { Button } from "./Button";
import { ArrowUpRight, FadeUp, MaskText } from "./Reveal";
import { Logo } from "./Logo";
import { RippleText } from "./RippleText";

const promises = [
  "Title documents shared upfront",
  "Private, discreet viewings",
  "One adviser, start to finish",
];

/** Closing call to action: a full-bleed photo card with the two ways to get in touch. */
export function Cta() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section
      className="bg-white px-2 pb-2 pt-[6vw] sm:px-4 sm:pb-4"
      aria-labelledby="cta-title"
    >
      <div
        ref={ref}
        className="relative isolate flex min-h-[min(92svh,860px)] flex-col justify-between overflow-hidden rounded-[28px] bg-night p-5 text-white sm:p-8 md:p-10"
      >
        <Image
          src="/images/interior-lounge.webp"
          alt=""
          fill
          sizes="100vw"
          className={`-z-10 object-cover transition-transform duration-[2400ms] ease-[var(--ease-out)] ${inView ? "scale-100" : "scale-110"}`}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/45 to-black/35" />

        <div className="flex items-start justify-between gap-6">
          <p className="t-micro flex items-center gap-3 text-white/85">
            <span className="size-1.5 rounded-full bg-gold" />
            Private consultation
          </p>
          <p className="t-micro text-right text-white/60">
            <LagosTime />
          </p>
        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <MaskText
              as="h2"
              id="cta-title"
              text={"Right address.\n*Right advice.*"}
              className="t-display"
            />
            <FadeUp
              delay={200}
              className="mt-6 max-w-[420px] text-[15px] leading-relaxed text-white/75"
            >
              Tell us what you’re looking for — area, size, budget and timing.
              We’ll take it from there.
            </FadeUp>
            <FadeUp delay={300} className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="light">
                Book a private viewing
              </Button>
              {phoneHref ? (
                <Button href={phoneHref} variant="glass" plain>
                  {`Call ${brand.phone}`}
                </Button>
              ) : (
                <Button href={`mailto:${brand.email}`} variant="glass" plain>
                  Email us
                </Button>
              )}
            </FadeUp>
          </div>

          <ul className="grid gap-px overflow-hidden rounded-[20px] border border-white/15 bg-white/15 backdrop-blur-md lg:w-[340px]">
            {promises.map((p, i) => (
              <li
                key={p}
                className="flex items-center gap-4 bg-night/40 px-5 py-4 text-[14px]"
              >
                <span className="font-serif text-[20px] italic text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function LagosTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Africa/Lagos",
    });
    const update = () => setTime(fmt.format(new Date()).toUpperCase());
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>Lagos {time || "--:--"} WAT</span>;
}

function FooterColumn({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="t-micro text-white/45">{title}</p>
      <ul className="mt-5 flex flex-col gap-3 text-[15px]">{children}</ul>
    </div>
  );
}

export function Footer() {
  const [sent, setSent] = useState(false);

  return (
    <footer className="relative overflow-hidden rounded-t-[28px] bg-night text-white">
      <div className="px-4 pt-16 sm:px-6 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" aria-label={`${brand.legalName} — home`}>
              <Logo className="h-12" />
            </Link>
            <p className="t-lead mt-8 max-w-[22ch] text-white/90">
              Exceptional homes and spaces across{" "}
              <em className="t-accent">Lagos.</em>
            </p>

            <form
              className="mt-10 max-w-[420px]"
              onSubmit={async (e) => {
                e.preventDefault();
                const email = String(
                  new FormData(e.currentTarget).get("email"),
                );
                setSent(
                  (await sendEnquiry(
                    { kind: "newsletter", email },
                    {
                      subject: "Market insights sign-up",
                      body: `Please add ${email} to the monthly market insights.`,
                    },
                  )) !== "error",
                );
              }}
            >
              <label htmlFor="newsletter" className="t-micro text-white/45">
                Market insights, monthly
              </label>
              <div className="mt-4 flex h-14 items-center rounded-full border border-white/15 bg-white/[0.04] pl-5 pr-1.5 transition-colors focus-within:border-white/40">
                <input
                  id="newsletter"
                  name="email"
                  type="email"
                  required
                  disabled={sent}
                  placeholder={
                    sent
                      ? "Thank you — you’re subscribed."
                      : "Your email address"
                  }
                  className="w-full bg-transparent text-[14px] outline-none placeholder:text-white/45"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  disabled={sent}
                  className="btn btn-light btn-round !size-11 shrink-0"
                >
                  <ArrowUpRight className="size-4" />
                </button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:col-span-7">
            <FooterColumn title="Explore">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="footer-link">
                    {n.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>
            <FooterColumn title="Featured homes">
              {latestListings.slice(0, 3).map((l) => (
                <li key={l.slug}>
                  <Link href={`/listings/${l.slug}`} className="footer-link">
                    {l.name}
                  </Link>
                  <span className="mt-0.5 block text-[12px] text-white/45">
                    {l.area} · {l.price}
                  </span>
                </li>
              ))}
            </FooterColumn>
            <FooterColumn title="Contact" className="col-span-2 sm:col-span-1">
              <li>
                <a href={`mailto:${brand.email}`} className="footer-link">
                  {brand.email}
                </a>
              </li>
              {phoneHref && (
                <li>
                  <a href={phoneHref} className="footer-link">
                    {brand.phone}
                  </a>
                </li>
              )}
              <li className="text-white/60">{brand.address}</li>
            </FooterColumn>
          </div>
        </div>
      </div>

      <RippleText
        text={brand.name.toUpperCase()}
        className="footer-wordmark mt-20 block whitespace-nowrap text-center text-[17.5vw] font-semibold leading-[0.8] tracking-[-0.06em] md:mt-28"
        strength={0.12}
      />

      <div className="flex flex-col gap-5 border-t border-white/10 px-4 py-6 text-[12px] text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span>© 2026 {brand.legalName}. All rights reserved.</span>
        <div className="flex items-center justify-between gap-6">
          <span className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </span>
          <a
            href="#top"
            aria-label="Back to top"
            className="btn btn-glass btn-round !size-10"
          >
            <ArrowUpRight className="size-4 -rotate-45" />
          </a>
        </div>
      </div>
    </footer>
  );
}
