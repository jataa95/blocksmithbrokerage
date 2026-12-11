import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { brand } from "@/lib/content";

// TODO(client): have a lawyer review these terms before relying on them.

export const metadata: Metadata = {
  title: "Terms of use",
  description: `The terms that apply when you use the ${brand.legalName} website.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      label="Terms"
      title="Terms"
      intro="The terms that apply when you use this website."
      updated="11 December 2026"
      sections={[
        {
          heading: "About these terms",
          body: (
            <p>
              This website is run by {brand.legalName}. By using it you agree to
              these terms. If you don’t agree, please don’t use the site.
            </p>
          ),
        },
        {
          heading: "Listings and prices",
          body: (
            <>
              <p>
                We take care to describe every property accurately, but listing
                details, photos, prices and availability are provided for
                information only and can change without notice. Nothing on this
                site is an offer or a contract.
              </p>
              <p>
                Before you commit to any property, inspect it in person and have
                your lawyer verify the title documents. A sale or lease is only
                binding once a written agreement has been signed by all parties.
              </p>
            </>
          ),
        },
        {
          heading: "Payments",
          body: (
            <p>
              We will never ask you to pay a deposit or fee through this website
              or to an account sent from an unfamiliar email address. Always
              confirm payment details with us by phone or in person before
              transferring money.
            </p>
          ),
        },
        {
          heading: "Our content",
          body: (
            <p>
              The text, photos, films, logo and design of this site belong to{" "}
              {brand.legalName} or are used with permission. You may share links
              to our pages, but please don’t copy or reuse our content without
              written permission.
            </p>
          ),
        },
        {
          heading: "Liability",
          body: (
            <p>
              We work to keep the site accurate and available, but we can’t
              guarantee it will always be error-free or uninterrupted. To the
              extent the law allows, we are not liable for losses arising from
              reliance on information on this site. Links to other websites are
              provided for convenience; we aren’t responsible for their content.
            </p>
          ),
        },
        {
          heading: "Governing law",
          body: (
            <p>
              These terms are governed by the laws of the Federal Republic of
              Nigeria, and the courts of Lagos State have jurisdiction over any
              dispute. Questions? Email{" "}
              <a
                href={`mailto:${brand.email}`}
                className="text-ink underline underline-offset-4"
              >
                {brand.email}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
