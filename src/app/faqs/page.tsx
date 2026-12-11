import type { Metadata } from "next";
import { Cta } from "@/components/Closing";
import { PageHero } from "@/components/PageHero";
import { FaqBrowser } from "@/components/Faq";
import { faqs } from "@/lib/content";
import { jsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about buying, payment, title documents and working with Blocsmith in Lagos.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  return (
    <main>
      <PageHero
        label="FAQs"
        title="Questions"
        intro="What clients ask us most about buying, payment and resale. Can’t find your answer? Just ask."
        image="/images/interior-chandelier.webp"
      />
      <FaqBrowser />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        })}
      />
      <Cta />
    </main>
  );
}
