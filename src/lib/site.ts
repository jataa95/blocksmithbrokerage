import { brand } from "./content";

/**
 * Canonical site URL. Vercel provides the production domain at build time;
 * set NEXT_PUBLIC_SITE_URL to override it (e.g. once a custom domain is live).
 */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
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
  telephone: brand.phone,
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
