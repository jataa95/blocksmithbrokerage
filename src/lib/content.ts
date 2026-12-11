/**
 * All site copy lives here so the client can edit it in one place.
 * Items marked TODO(client) are placeholders that must be confirmed
 * before launch (contact details, prices, FAQ answers).
 */

export const brand = {
  name: "Blocsmith",
  legalName: "Blocsmith Brokerage",
  tagline: "Luxury real estate · Lagos",
  // TODO(client): confirm contact details.
  email: "hello@blocsmithbrokerage.com",
  /** Shown as written, e.g. "+234 803 123 4567". Phone links and the call button stay hidden while this is null. */
  phone: null as string | null,
  address: "Victoria Island, Lagos, Nigeria",
};

/** `tel:` link for the brand phone number, or null while no number is set. */
export const phoneHref = brand.phone
  ? `tel:${brand.phone.replace(/[^+\d]/g, "")}`
  : null;

export const nav = [
  { label: "Home", href: "/", image: "/images/interior-lounge.webp" },
  { label: "Listings", href: "/listings", image: "/images/listings/vgc-5-bed-luxury-duplex/02.webp" },
  { label: "Services", href: "/services", image: "/images/interior-kitchen.webp" },
  { label: "About", href: "/about", image: "/images/interior-chandelier.webp" },
  { label: "FAQs", href: "/faqs", image: "/images/interior-bath.webp" },
  { label: "Contact", href: "/contact", image: "/images/interior-pool.webp" },
];

/**
 * Home hero film, played full-screen. `listing` links the "Now showing" card
 * to the home in the film. Set to null to fall back to the photo slideshow
 * below. A landscape 1080p (or 4K) clip will look sharpest on desktop.
 */
export const heroVideo: {
  src: string;
  poster: string;
  listing: string;
} | null = {
  src: "/videos/hero-ajah.mp4",
  poster: "/videos/hero-ajah-poster.webp",
  listing: "ajah-3-bed-terrace-duplex",
};

export const heroSlides = [
  "/images/hero-living.webp",
  "/images/hero-lounge.webp",
  "/images/hero-kitchen.webp",
];

export const stats = [
  { value: 100, suffix: "+", label: "Properties sold" },
  { value: 80, suffix: "+", label: "Clients served" },
  { value: 50, suffix: "+", label: "Five-star reviews" },
];

export const services = [
  {
    title: "Luxury Sales",
    meta: "Residential · Prime",
    summary:
      "Representing exceptional homes to qualified buyers, with discreet marketing and expert negotiation.",
    detail: "Private & off-market · Full representation",
    scope: [
      "Valuation & pricing strategy",
      "Off-market & private listings",
      "Architectural photography & film",
      "Negotiation through to completion",
    ],
    image: "/images/interior-double-height.webp",
  },
  {
    title: "Acquisitions",
    meta: "Residential · Commercial",
    summary:
      "Sourcing and securing the right asset on your behalf — from family homes to income-generating buildings.",
    detail: "Buyer-side mandate · Verified titles",
    scope: [
      "Brief & search strategy",
      "Due diligence & title verification",
      "Access to off-market stock",
      "Transaction management",
    ],
    image: "/images/listing-tollgate-5bed-b.webp",
  },
  {
    title: "Leasing",
    meta: "Long-let · Short-let · Commercial",
    summary:
      "Matching verified tenants with exceptional residences and workspaces across Lagos.",
    detail: "Landlord & tenant representation",
    scope: [
      "Tenant & landlord vetting",
      "Lease negotiation",
      "Short-let & corporate lets",
      "Renewals & property management",
    ],
    image: "/images/interior-living.webp",
  },
  {
    title: "Advisory",
    meta: "Investment · Development",
    summary:
      "Independent counsel on investment, estate development and long-term portfolio strategy.",
    detail: "Market intelligence · Feasibility",
    scope: [
      "Market & feasibility studies",
      "Land banking & investment",
      "Estate development advisory",
      "Portfolio review",
    ],
    image: "/images/interior-kitchen-dark.webp",
  },
];

export const testimonials = [
  {
    quote:
      "Blocsmith made the entire process of finding a new apartment in Lekki so easy. The team was professional, responsive, and truly cared about finding a place that suited my lifestyle and budget.",
    name: "Chinedu A.",
    role: "Businessman, Lagos",
  },
];

// TODO(client): confirm every answer with the client before launch.
// `home: true` puts a question in the short list on the home page.
export const faqCategories = ["Buying", "Payment", "Title & documents", "Working with us"] as const;
export type FaqCategory = (typeof faqCategories)[number];

export const faqs: { q: string; a: string; category: FaqCategory; home?: boolean }[] = [
  {
    category: "Buying",
    home: true,
    q: "How do I start looking for a home with Blocsmith?",
    a: "Tell us what you need: area, size, budget and timing. We shortlist homes that fit, including off-market options, and arrange private viewings at times that suit you.",
  },
  {
    category: "Buying",
    q: "Can I view a property before I pay anything?",
    a: "Yes. We arrange a viewing for every home on your shortlist, in person or by live video call if you are abroad, before any commitment or payment.",
  },
  {
    category: "Buying",
    q: "Can I buy from outside Nigeria?",
    a: "Yes. Many of our clients buy from abroad. We handle viewings by video, coordinate with your lawyer and keep you updated in writing at every stage.",
  },
  {
    category: "Buying",
    home: true,
    q: "Can I resell after purchase?",
    a: "Yes. Once your purchase completes and title is transferred, the property is yours to sell. Our sales team can advise on timing and value when you are ready.",
  },
  {
    category: "Payment",
    home: true,
    q: "What payment plans are available?",
    a: "Payment structures vary by property and developer. Many off-plan and new-build homes offer staged plans; we will outline every option available for the properties on your shortlist.",
  },
  {
    category: "Payment",
    q: "How do I make payment?",
    a: "Payments are made by bank transfer to verified accounts only, confirmed in writing at each stage of the transaction. We never request payment to personal accounts.",
  },
  {
    category: "Payment",
    q: "Do you offer mortgage support?",
    a: "We work alongside trusted lenders and can introduce you to mortgage partners, then coordinate with them throughout your purchase.",
  },
  {
    category: "Title & documents",
    home: true,
    q: "What title documents come with a home?",
    a: "Each listing shows its title, such as Governor’s Consent or Certificate of Occupancy, and whether it has building approval. We share copies for your lawyer to verify before you commit.",
  },
  {
    category: "Title & documents",
    q: "Should I use my own lawyer?",
    a: "We recommend it. Your lawyer can verify title and review the contract independently, and we work with them directly to keep the process moving.",
  },
  {
    category: "Working with us",
    home: true,
    q: "Do you handle leasing and commercial property?",
    a: "Yes. Alongside sales we lease homes and commercial spaces across Lagos, and advise investors on acquisitions and portfolio decisions.",
  },
  {
    category: "Working with us",
    q: "Is my enquiry kept confidential?",
    a: "Always. Many clients come to us for discretion; we share your details only with the parties your transaction needs, and only with your agreement.",
  },
];
