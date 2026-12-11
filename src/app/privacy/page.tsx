import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { brand } from "@/lib/content";

// TODO(client): have a lawyer review this notice before relying on it.

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${brand.legalName} collects, uses and protects your personal information.`,
  alternates: { canonical: "/privacy" },
};

const mail = (
  <a
    href={`mailto:${brand.email}`}
    className="text-ink underline underline-offset-4"
  >
    {brand.email}
  </a>
);

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Privacy"
      title="Privacy"
      intro="How we collect, use and protect your information, in plain language."
      updated="11 December 2026"
      sections={[
        {
          heading: "Who we are",
          body: (
            <p>
              {brand.legalName} (“we”, “us”) is a real estate brokerage based in{" "}
              {brand.address}. We are responsible for the personal information
              you share with us through this website, by email, by phone or in
              person, and we handle it in line with the Nigeria Data Protection
              Act 2023.
            </p>
          ),
        },
        {
          heading: "What we collect",
          body: (
            <>
              <p>Only what you choose to give us:</p>
              <ul className="list-disc pl-5">
                <li>Your name, email address and phone number.</li>
                <li>
                  What you’re looking for: the homes, areas, budget and timing
                  you tell us about.
                </li>
                <li>
                  Your email address, if you sign up for our market insights.
                </li>
              </ul>
              <p>
                Like most websites, our hosting provider also records basic
                technical information (such as your browser type and the pages
                you visit) to keep the site secure and to count visits. This
                does not identify you personally, and we don’t use advertising
                cookies.
              </p>
            </>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <ul className="list-disc pl-5">
              <li>To reply to your enquiry and arrange viewings.</li>
              <li>
                To help you buy, sell, lease or invest in property, including
                sharing your details with a seller, landlord, lawyer or
                developer when you ask us to.
              </li>
              <li>
                To send our monthly market insights, if you asked for them.
                Every email has a way to unsubscribe.
              </li>
              <li>
                To meet our legal obligations, such as record-keeping and
                anti-money-laundering checks.
              </li>
            </ul>
          ),
        },
        {
          heading: "Who we share it with",
          body: (
            <p>
              We never sell your information. We share it only with the parties
              involved in your transaction (with your agreement), with service
              providers who help us run the business (for example our email and
              website hosting providers, who may store data outside Nigeria
              under appropriate safeguards), and with authorities where the law
              requires it.
            </p>
          ),
        },
        {
          heading: "How long we keep it",
          body: (
            <p>
              We keep enquiry details for as long as we’re helping you, and then
              for up to six years for legal and accounting purposes, unless you
              ask us to delete them sooner and the law allows it.
            </p>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              You can ask to see the information we hold about you, correct it,
              delete it, or stop us using it for marketing. Email {mail} and
              we’ll respond within 30 days. If you’re unhappy with how we’ve
              handled your information, you can complain to the Nigeria Data
              Protection Commission.
            </p>
          ),
        },
        {
          heading: "Contact",
          body: <p>Questions about this policy? Email {mail}.</p>,
        },
      ]}
    />
  );
}
