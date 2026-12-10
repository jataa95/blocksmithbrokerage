"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { latestListings as all, type Listing } from "@/lib/listings";
import { ListingCard, ListingSpecs } from "./Listings";
import { ArrowUpRight } from "./Reveal";
import { ButtonInner, buttonClass } from "./Button";

const areas = [
  "All areas",
  ...Array.from(new Set(all.map((l) => l.area))).sort(),
];
const bedOptions = [
  "Any",
  ...Array.from(new Set(all.map((l) => l.beds)))
    .sort()
    .map(String),
];
const maxPrices = [
  { label: "Any budget", value: Infinity },
  { label: "Up to ₦100M", value: 100_000_000 },
  { label: "Up to ₦300M", value: 300_000_000 },
  { label: "Up to ₦500M", value: 500_000_000 },
  { label: "Up to ₦600M", value: 600_000_000 },
];
const sorts = [
  "Newest first",
  "Price: low to high",
  "Price: high to low",
] as const;

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full appearance-none rounded-full border border-line bg-white pl-4 pr-10 text-[14px] outline-none transition-colors hover:border-ink/40 focus:border-ink"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 12 12"
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 size-2.5 -translate-y-1/2 fill-none stroke-current stroke-[1.5]"
      >
        <path d="m2 4 4 4 4-4" />
      </svg>
    </label>
  );
}

/** List view: one aligned row per home, like a schedule of properties. */
function ListingRow({ listing: l }: { listing: Listing }) {
  return (
    <Link
      href={`/listings/${l.slug}`}
      className="group grid grid-cols-[88px_1fr] items-center gap-4 rounded-[20px] p-2 transition-colors duration-300 hover:bg-ivory sm:grid-cols-[120px_1fr_auto] sm:gap-6 lg:grid-cols-[140px_90px_1.4fr_1.2fr_auto_48px]"
    >
      <span className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-ivory">
        <Image
          src={l.photos[0].src}
          alt=""
          fill
          sizes="140px"
          className="object-cover"
        />
      </span>
      <span className="t-label hidden text-ink/50 lg:block">{l.ref}</span>
      <span className="min-w-0">
        <span className="block truncate text-[18px] font-semibold tracking-[-0.02em] sm:text-[20px]">
          {l.name}
        </span>
        <span className="mt-0.5 block text-[13px] text-ink/60">
          <span className="lg:hidden">{l.ref} · </span>
          {l.location}
        </span>
        <span className="mt-2 block sm:hidden">
          <span className="text-[16px] font-semibold">{l.price}</span>
        </span>
      </span>
      <span className="hidden lg:block">
        <ListingSpecs listing={l} />
      </span>
      <span className="hidden text-right text-[20px] font-semibold tracking-[-0.02em] sm:block">
        {l.price}
      </span>
      <span className="hidden size-11 place-items-center rounded-full bg-ink/[0.05] transition-colors duration-300 group-hover:bg-ink group-hover:text-white lg:grid">
        <ArrowUpRight className="size-4" />
      </span>
    </Link>
  );
}

/** Search, area chips, filters, sort and a grid/list toggle over the listings, with live results. */
export function ListingsBrowser() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState(areas[0]);
  const [beds, setBeds] = useState("Any");
  const [max, setMax] = useState(String(Infinity));
  const [sort, setSort] = useState<(typeof sorts)[number]>(sorts[0]);
  const [view, setView] = useState<"grid" | "list">("grid");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = all.filter(
      (l) =>
        (!q ||
          [l.name, l.location, l.ref, l.type, `${l.beds} bed`].some((f) =>
            f.toLowerCase().includes(q),
          )) &&
        (area === areas[0] || l.area === area) &&
        (beds === "Any" || l.beds === Number(beds)) &&
        l.priceValue <= Number(max),
    );
    if (sort === "Price: low to high")
      out.sort((a, b) => a.priceValue - b.priceValue);
    if (sort === "Price: high to low")
      out.sort((a, b) => b.priceValue - a.priceValue);
    return out;
  }, [query, area, beds, max, sort]);

  const filtered =
    query !== "" ||
    area !== areas[0] ||
    beds !== "Any" ||
    max !== String(Infinity);
  const reset = () => {
    setQuery("");
    setArea(areas[0]);
    setBeds("Any");
    setMax(String(Infinity));
    setSort(sorts[0]);
  };

  const pill = (active: boolean) =>
    `h-10 shrink-0 rounded-full px-4 text-[13px] transition-colors duration-300 ${
      active ? "bg-ink text-white" : "bg-ink/[0.05] text-ink hover:bg-ink/10"
    }`;

  return (
    <>
      <div role="search" className="rounded-[24px] bg-ivory p-3 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative block lg:w-[300px]">
            <span className="sr-only">Search listings</span>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 fill-none stroke-current stroke-[1.6]"
            >
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4.5 4.5" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search area, bedrooms or reference"
              className="h-11 w-full rounded-full border border-line bg-white pl-11 pr-4 text-[14px] outline-none transition-colors hover:border-ink/40 focus:border-ink"
            />
          </label>
          <div
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0"
            role="group"
            aria-label="Area"
          >
            {areas.map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={area === a}
                onClick={() => setArea(a)}
                className={pill(area === a)}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Select
            label="Bedrooms"
            value={beds}
            onChange={setBeds}
            options={bedOptions.map((b) => ({
              label: b === "Any" ? "Any bedrooms" : `${b} bedrooms`,
              value: b,
            }))}
          />
          <Select
            label="Budget"
            value={max}
            onChange={setMax}
            options={maxPrices.map((p) => ({
              label: p.label,
              value: String(p.value),
            }))}
          />
          <div className="col-span-2 sm:col-span-1">
            <Select
              label="Sort by"
              value={sort}
              onChange={(v) => setSort(v as (typeof sorts)[number])}
              options={sorts.map((s) => ({ label: s, value: s }))}
            />
          </div>
        </div>
      </div>

      <div className="mb-8 mt-6 flex items-center justify-between gap-4 text-[13px] text-ink/60">
        <span aria-live="polite">
          Showing{" "}
          <span className="font-semibold text-ink">{results.length}</span> of{" "}
          {all.length} homes
          {filtered && (
            <>
              {" · "}
              <button
                type="button"
                onClick={reset}
                className="underline underline-offset-4 hover:text-ink"
              >
                Clear filters
              </button>
            </>
          )}
        </span>
        <div
          className="flex rounded-full bg-ink/[0.05] p-1"
          role="group"
          aria-label="View"
        >
          {(["grid", "list"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`h-8 rounded-full px-3.5 text-[12px] capitalize transition-colors duration-300 ${
                view === v
                  ? "bg-white text-ink shadow-sm"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="grid place-items-center gap-4 rounded-[24px] border border-line py-20 text-center">
          <p className="t-row">No homes match those filters.</p>
          <button
            type="button"
            onClick={reset}
            className={buttonClass({ variant: "outline", plain: true })}
          >
            <ButtonInner plain>Clear filters</ButtonInner>
          </button>
        </div>
      ) : view === "grid" ? (
        <ul className="grid gap-x-3 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((l, i) => (
            <li key={l.slug}>
              <ListingCard listing={l} dark={false} index={i} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="flex flex-col divide-y divide-line border-y border-line">
          {results.map((l) => (
            <li key={l.slug} className="py-2">
              <ListingRow listing={l} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
