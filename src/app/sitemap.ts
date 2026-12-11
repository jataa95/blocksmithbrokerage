import type { MetadataRoute } from "next";
import { nav } from "@/lib/content";
import { listings } from "@/lib/listings";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...nav.map((item) => ({
      url: absoluteUrl(item.href),
      changeFrequency: "monthly" as const,
      priority: item.href === "/" ? 1 : 0.7,
    })),
    ...["/privacy", "/terms"].map((href) => ({
      url: absoluteUrl(href),
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
    ...listings.map((l) => ({
      url: absoluteUrl(`/listings/${l.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: [absoluteUrl(l.photos[0].src)],
    })),
  ];
}
