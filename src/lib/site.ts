import { brand } from "./content";

/** The live domain. Share cards, the sitemap and structured data point here. */
export const PRODUCTION_URL = "https://www.blocsmithbrokerage.com";

/**
 * Canonical site URL: the live domain on production builds, the deployment's
 * own URL on Vercel previews, localhost in development. NEXT_PUBLIC_SITE_URL
 * overrides all of these.
 */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_ENV === "production"
      ? PRODUCTION_URL
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : process.env.NODE_ENV === "production"
          ? PRODUCTION_URL
          : "http://localhost:3000"),
);

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

/** schema.org description of the brokerage, embedded on every page. */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: brand.legalName,
  url: siteUrl.toString(),
  logo: absoluteUrl("/logo-ink.png"),
  email: brand.email,
  ...(brand.phone ? { telephone: brand.phone } : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Victoria Island, Lagos",
    addressCountry: "NG",
  },
  areaServed: ["Ikoyi", "Lekki", "Victoria Island", "Banana Island", "Ajah"].map((name) => ({
    "@type": "Place",
    name: `${name}, Lagos`,
  })),
};

/** Renders JSON-LD safely (no closing-script injection). */
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
