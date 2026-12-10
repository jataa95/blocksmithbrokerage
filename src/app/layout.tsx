import type { Metadata, Viewport } from "next";
import { DM_Sans, Instrument_Serif, Inter_Tight } from "next/font/google";
import { Footer } from "@/components/Closing";
import { Cursor } from "@/components/Cursor";
import { Intro } from "@/components/Intro";
import { Menu } from "@/components/Menu";
import { SmoothScroll } from "@/components/SmoothScroll";
import { jsonLd, organizationJsonLd, siteUrl } from "@/lib/site";
import "./globals.css";
import OjdznCredit from "../components/OjdznCredit";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Blocsmith Brokerage — Luxury Real Estate in Lagos",
    template: "%s — Blocsmith Brokerage",
  },
  description:
    "Luxury sales, acquisitions, leasing and advisory across Ikoyi, Lekki, Victoria Island and Banana Island.",
  openGraph: {
    type: "website",
    siteName: "Blocsmith Brokerage",
    locale: "en_NG",
    images: ["/images/hero-lounge.webp"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0d0c0b",
};

// Skips the brand intro before first paint on repeat visits / reduced motion.
const introScript = `try{if(sessionStorage.getItem('bs:intro')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('no-intro')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${interTight.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organizationJsonLd)} />
      </head>
      <body>
        <Intro />
        <Menu />
        {children}
        <Footer />
        <OjdznCredit from="blocksmithbrokerage" />
        <SmoothScroll />
        <Cursor />
      </body>
    </html>
  );
}
