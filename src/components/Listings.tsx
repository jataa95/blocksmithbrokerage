import Image from "next/image";
import Link from "next/link";
import { latestListings, titleShort, type Listing } from "@/lib/listings";
import { ArrowUpRight, FadeUp, MaskText } from "./Reveal";
import { Button } from "./Button";

/** Spec chips under a listing: bedrooms, type and title. */
export function ListingSpecs({
  listing: l,
  dark = false,
}: {
  listing: Listing;
  dark?: boolean;
}) {
  return (
    <ul className="flex flex-wrap gap-1.5 text-[12px]">
      {[`${l.beds} beds`, l.type, titleShort(l)].map((s) => (
        <li
          key={s}
          className={`rounded-full px-2.5 py-1 ${dark ? "bg-white/[0.08] text-white/75" : "bg-ink/[0.05] text-ink/70"}`}
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

/** One listing: cover photo, then reference, name, price and specs, all on fixed lines so cards align in a grid. */
export function ListingCard({
  listing: l,
  dark = true,
  index = 0,
}: {
  listing: Listing;
  dark?: boolean;
  index?: number;
}) {
  const cover = l.photos[0];
  return (
    <FadeUp delay={(index % 3) * 90} className="h-full">
      <Link
        href={`/listings/${l.slug}`}
        className="group flex h-full flex-col"
        aria-label={`${l.name}, ${l.location}, ${l.price} — view property`}
      >
        <div
          className={`relative aspect-[4/5] overflow-hidden rounded-[20px] ${dark ? "bg-white/5" : "bg-ivory"}`}
        >
          <Image
            src={cover.src}
            alt={`${l.name} in ${l.location} — ${cover.alt}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <span className="t-micro rounded-full bg-white/90 px-3 py-1.5 text-ink backdrop-blur-sm">
              {l.status}
            </span>
            <span className="t-micro rounded-full bg-black/55 px-3 py-1.5 text-white backdrop-blur-sm">
              {l.photos.length} photos
            </span>
          </div>
          <span className="absolute bottom-3 right-3 grid size-11 translate-y-2 place-items-center rounded-full bg-white text-ink opacity-0 transition-[opacity,translate] duration-500 ease-[var(--ease-out)] group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
        <div className="flex flex-1 flex-col px-1 pt-4">
          <p
            className={`t-label flex justify-between gap-4 ${dark ? "text-white/50" : "text-ink/50"}`}
          >
            <span>{l.ref}</span>
            <span>{l.location}</span>
          </p>
          <div className="mt-2 flex items-baseline justify-between gap-4">
            <h3 className="truncate text-[clamp(20px,1.6vw,24px)] font-semibold tracking-[-0.03em]">
              {l.name}
            </h3>
            <span className="shrink-0 text-[clamp(20px,1.6vw,24px)] font-semibold tracking-[-0.03em]">
              {l.price}
            </span>
          </div>
          <div className="mt-3">
            <ListingSpecs listing={l} dark={dark} />
          </div>
        </div>
      </Link>
    </FadeUp>
  );
}

export function ListingGrid({
  items,
  dark = true,
  columns = 4,
}: {
  items: Listing[];
  dark?: boolean;
  columns?: 3 | 4;
}) {
  return (
    <ul
      className={`grid gap-x-3 gap-y-12 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : "xl:grid-cols-4"}`}
    >
      {items.map((l, i) => (
        <li key={l.slug}>
          <ListingCard listing={l} dark={dark} index={i} />
        </li>
      ))}
    </ul>
  );
}

/** How many homes the home page features; the rest are on /listings. */
const FEATURED = 3;

/** Home page: dark "featured residences" section. */
export function Listings() {
  return (
    <section className="relative bg-accent pb-[8vw] pt-[10vw] text-white">
      <div className="flex flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-end">
        <MaskText text={"Featured\n*residences.*"} className="t-display" />
        <FadeUp className="max-w-[340px] text-[15px] leading-relaxed text-white/70">
          Current homes across Lekki, each with Governor’s Consent and building
          approval.
        </FadeUp>
      </div>

      <div className="mt-12 px-2">
        <ListingGrid items={latestListings.slice(0, FEATURED)} columns={3} />
      </div>

      <div className="mt-10 flex justify-center px-4">
        <Button href="/listings" variant="light">
          {`View all ${latestListings.length} homes`}
        </Button>
      </div>
    </section>
  );
}
