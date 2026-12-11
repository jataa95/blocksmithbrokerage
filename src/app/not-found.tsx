import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { latestListings } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col overflow-hidden bg-night px-4 pb-16 pt-6 text-white sm:px-6">
      <Link href="/" aria-label="Blocsmith Brokerage — home">
        <Logo className="h-11 sm:h-12" />
      </Link>
      <div className="my-auto max-w-[720px] pt-24">
        <p className="t-micro text-gold">Error 404</p>
        <h1 className="t-display mt-6">
          This door <em className="t-accent">doesn’t open.</em>
        </h1>
        <p className="mt-6 max-w-[440px] text-[15px] leading-relaxed text-white/70">
          The page you’re looking for has moved, or the home has been sold. Our
          current residences are just a click away.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/listings" variant="light">
            View residences
          </Button>
          <Button href="/" variant="glass" plain>
            Back to home
          </Button>
        </div>
      </div>
      <ul className="mt-16 flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-white/60">
        {latestListings.slice(0, 3).map((l) => (
          <li key={l.slug}>
            <Link href={`/listings/${l.slug}`} className="footer-link">
              {l.name}, {l.area} · {l.price}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
