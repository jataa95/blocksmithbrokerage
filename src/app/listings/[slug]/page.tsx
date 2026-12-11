import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ListingGrid } from "@/components/Listings";
import { Logo } from "@/components/Logo";
import {
  GalleryProvider,
  ListingCover,
  PhotoGrid,
} from "@/components/PropertyGallery";
import { FadeUp, MaskText } from "@/components/Reveal";
import { brand } from "@/lib/content";
import { getListing, latestListings, listings } from "@/lib/listings";
import { absoluteUrl, jsonLd } from "@/lib/site";
import { Button } from "@/components/Button";

export function generateStaticParams() {
  return listings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/listings/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = getListing(slug);
  if (!l) return {};
  return {
    title: `${l.name}, ${l.location} — ${l.price}`,
    description: `${l.beds} bedroom ${l.type.toLowerCase()} for sale in ${l.location}.${l.headline ? ` ${l.headline}.` : ""} ${l.title}. ${l.photos.length} photos.`,
    alternates: { canonical: `/listings/${l.slug}` },
    openGraph: {
      url: `/listings/${l.slug}`,
      images: [
        {
          url: `/og/${l.slug}.jpg`,
          width: 1200,
          height: 630,
          alt: `${l.name}, ${l.location}`,
        },
      ],
    },
    twitter: { images: [`/og/${l.slug}.jpg`] },
  };
}

export default async function ListingPage({
  params,
}: PageProps<"/listings/[slug]">) {
  const { slug } = await params;
  const l = getListing(slug);
  if (!l) notFound();

  const facts = [
    [
      "Price",
      l.priceNote ? `${l.price} (${l.priceNote.toLowerCase()})` : l.price,
    ],
    ["Bedrooms", String(l.beds)],
    ["Type", l.type],
    ["Location", l.location],
    ["Title", l.title],
    ["Status", l.status],
    ["Reference", l.ref],
  ];
  const others = latestListings.filter((o) => o.slug !== l.slug).slice(0, 3);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: `${l.name}, ${l.location}`,
    url: absoluteUrl(`/listings/${l.slug}`),
    image: l.photos.slice(0, 6).map((p) => absoluteUrl(p.src)),
    description: [l.headline, ...(l.features ?? [])].filter(Boolean).join(". "),
    offers: {
      "@type": "Offer",
      price: l.priceValue,
      priceCurrency: "NGN",
      availability: "https://schema.org/InStock",
    },
    about: {
      "@type": "SingleFamilyResidence",
      numberOfBedrooms: l.beds,
      address: {
        "@type": "PostalAddress",
        addressLocality: l.location,
        addressRegion: "Lagos",
        addressCountry: "NG",
      },
    },
  };

  return (
    <main className="bg-white">
      <GalleryProvider photos={l.photos} name={`${l.name}, ${l.location}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(structuredData)}
        />
        <div className="flex items-center gap-6 px-4 pt-6 sm:px-6 sm:pt-7">
          <Link href="/" aria-label={`${brand.legalName} — home`}>
            <Logo tone="dark" className="h-11 sm:h-12" />
          </Link>
          <nav
            aria-label="Breadcrumb"
            className="hidden text-[12px] text-ink/60 sm:block"
          >
            <Link href="/listings" className="hover:text-ink">
              Listings
            </Link>{" "}
            / <span className="text-ink">{l.ref}</span>
          </nav>
        </div>

        <section className="grid gap-10 px-4 pb-[8vw] pt-10 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-[5vw]">
          <FadeUp className="mx-auto w-full max-w-[640px] lg:sticky lg:top-6 lg:self-start">
            <ListingCover status={l.status} />
          </FadeUp>

          <div className="lg:pt-6">
            <p className="t-label text-ink/50">
              {l.ref} · {l.status}
            </p>
            <MaskText as="h1" text={l.name} className="t-h2 mt-4" />
            <p className="mt-3 text-[17px] text-ink/70">{l.location}</p>
            {l.headline && (
              <p className="mt-2 text-[15px] text-ink/60">{l.headline}</p>
            )}
            <p className="mt-8 text-[clamp(44px,5vw,84px)] font-semibold leading-none tracking-[-0.05em]">
              {l.price}
              {l.priceNote && (
                <span className="ml-3 align-middle text-[15px] font-normal tracking-normal text-ink/50">
                  {l.priceNote}
                </span>
              )}
            </p>

            <dl className="mt-10 border-t border-line">
              {facts.map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[120px_1fr] gap-4 border-b border-line py-4 text-[15px]"
                >
                  <dt className="text-ink/50">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>

            {l.features && (
              <div className="mt-10">
                <h2 className="t-label text-ink/50">Features</h2>
                <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-[15px] sm:grid-cols-2">
                  {l.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] size-1 shrink-0 rounded-full bg-ink"
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact">Arrange a viewing</Button>
              <Button
                href={`mailto:${brand.email}?subject=${encodeURIComponent(`Enquiry: ${l.name}, ${l.location} (${l.ref})`)}`}
                variant="outline"
                plain
              >
                Email about this home
              </Button>
            </div>
            <Link
              href="/listings"
              className="mt-8 inline-block text-[13px] text-ink/60 underline underline-offset-4 hover:text-ink"
            >
              ← All listings
            </Link>
          </div>
        </section>

        <section
          className="px-4 pb-[10vw] sm:px-6"
          aria-labelledby="photos-title"
        >
          <div className="mb-10 flex flex-col justify-between gap-6 border-t border-line pt-[6vw] md:flex-row md:items-end">
            <MaskText
              as="h2"
              id="photos-title"
              text={"Inside this\n*home.*"}
              className="t-h2"
            />
            <p className="max-w-[340px] text-[15px] leading-relaxed text-ink/70">
              {l.photos.length} photos of the home. Select any photo to open it
              full screen, then use the arrows, your keyboard or a swipe to move
              through them.
            </p>
          </div>
          <PhotoGrid />
        </section>
      </GalleryProvider>

      <section className="bg-accent px-2 pb-[8vw] pt-[8vw] text-white">
        <div className="mb-10 flex items-end justify-between gap-6 px-2 sm:px-4">
          <MaskText as="h2" text={"More *homes.*"} className="t-h2" />
          <Button href="/listings" variant="glass" size="sm">
            All listings
          </Button>
        </div>
        <ListingGrid items={others} columns={3} />
      </section>
    </main>
  );
}
