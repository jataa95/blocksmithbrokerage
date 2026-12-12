/**
 * Current listings. Details come from the client's listing flyers. Each
 * listing's first photo is its cover: a clean exterior with no text on it
 * (logos and price panels were cropped or retouched out of the flyers).
 * TODO(client): confirm availability and that the photo groupings are correct.
 */

export type Photo = { src: string; width: number; height: number; alt: string };

export type Listing = {
  slug: string;
  ref: string;
  name: string;
  area: string;
  location: string;
  type: string;
  beds: number;
  status: "For sale" | "For lease";
  price: string;
  priceValue: number;
  title: string;
  /** Short line under the name, e.g. what makes the home stand out. */
  headline?: string;
  /** Qualifies the price, e.g. "Net". */
  priceNote?: string;
  /** Features as listed by the client. */
  features?: string[];
  photos: Photo[];
};

export const listings: Listing[] = [
  {
    slug: "lekki-phase-1-4-bed-terrace-duplex",
    ref: "BB-06",
    name: "4 Bed Terrace Duplex",
    area: "Lekki Phase 1",
    location: "Lekki Phase 1, Lagos",
    type: "Terrace duplex",
    beds: 4,
    status: "For sale",
    price: "₦470M",
    priceValue: 470_000_000,
    title: "Building Approval / Governor’s Consent",
    headline: "Brand new, with swimming pool, gym & seat-out area",
    features: [
      "4 bedrooms, all en-suite",
      "Master bedroom with wardrobe",
      "Modern kitchen appliances: oven, microwave, gas burner",
      "Well-polished cabinets",
      "Ample living area with chandelier",
      "Modern interior design and well-detailed finishing",
      "Modern sanitary ware",
      "Balcony",
      "Swimming pool, gym & seat-out area",
      "2 car park spaces",
      "24 hrs power supply",
      "Good road and drainage",
    ],
    photos: [
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/01.webp", width: 1200, height: 1600, alt: "Terrace duplexes with shaded parking" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/02.webp", width: 1200, height: 1600, alt: "Estate street" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/03.webp", width: 1200, height: 1600, alt: "Living room and staircase" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/04.webp", width: 1200, height: 1600, alt: "Living room towards the entrance" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/05.webp", width: 1200, height: 1600, alt: "Kitchen with built-in oven, microwave and wine cabinets" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/06.webp", width: 1200, height: 1600, alt: "Kitchen with side door" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/07.webp", width: 1200, height: 1600, alt: "Family lounge opening onto the balcony" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/08.webp", width: 1200, height: 1600, alt: "Master bedroom with fitted wardrobe wall" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/09.webp", width: 1200, height: 1600, alt: "Master bedroom with balcony doors" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/10.webp", width: 1200, height: 1600, alt: "Master bathroom with freestanding tub and shower" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/11.webp", width: 1200, height: 1600, alt: "Balcony" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/12.webp", width: 1200, height: 1600, alt: "Bedroom" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/13.webp", width: 1200, height: 1600, alt: "Bedroom with wardrobe and en-suite" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/14.webp", width: 1200, height: 1600, alt: "Bedroom with fitted wardrobes" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/15.webp", width: 1200, height: 1600, alt: "Bedroom with fitted wardrobes" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/16.webp", width: 1200, height: 1600, alt: "En-suite shower" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/17.webp", width: 1200, height: 1600, alt: "Covered swimming pool" },
      { src: "/images/listings/lekki-phase-1-4-bed-terrace-duplex/18.webp", width: 1200, height: 1600, alt: "Residents’ gym" },
    ],
  },
  {
    slug: "ajah-3-bed-terrace-duplex",
    ref: "BB-05",
    name: "3 Bed Terrace Duplex",
    area: "Ajah",
    location: "Ajah, Lekki",
    type: "Terrace duplex",
    beds: 3,
    status: "For sale",
    price: "₦90M",
    priceValue: 90_000_000,
    priceNote: "Net",
    title: "Building Approval / Governor’s Consent",
    headline: "Brand new, with swimming pool & gym",
    features: [
      "3 bedrooms, all en-suite",
      "Master bedroom with wardrobe",
      "Open-plan kitchen",
      "Modern kitchen appliances: oven, microwave, gas burner",
      "Well-polished cabinets",
      "Ample living area with chandelier",
      "Modern interior design and well-detailed finishing",
      "Modern sanitary ware",
      "Balcony",
      "Swimming pool & gym",
      "2 car park spaces",
      "20 hrs power supply",
      "Good road and drainage",
    ],
    photos: [
      { src: "/images/listings/ajah-3-bed-terrace-duplex/01.webp", width: 1200, height: 1600, alt: "Front elevation with carport and balcony" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/02.webp", width: 1200, height: 1600, alt: "Estate street with terrace homes" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/03.webp", width: 1200, height: 1600, alt: "Swimming pool and deck" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/04.webp", width: 1200, height: 1600, alt: "Swimming pool and glass-fronted gym" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/05.webp", width: 1200, height: 1600, alt: "Open-plan kitchen with oven and microwave" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/06.webp", width: 1200, height: 1600, alt: "Kitchen and dining area" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/07.webp", width: 1200, height: 1600, alt: "Living area, staircase and front door" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/08.webp", width: 1200, height: 1600, alt: "Bedroom" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/09.webp", width: 1200, height: 1600, alt: "Master bedroom with wardrobe" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/10.webp", width: 1200, height: 1600, alt: "Wardrobe" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/11.webp", width: 1200, height: 1600, alt: "En-suite bathroom with shower" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/12.webp", width: 1200, height: 1600, alt: "Bedroom with wardrobe" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/13.webp", width: 1200, height: 1600, alt: "Bedroom with wardrobe" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/14.webp", width: 1200, height: 1600, alt: "En-suite bathroom" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/15.webp", width: 1200, height: 1600, alt: "En-suite bathroom" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/16.webp", width: 1200, height: 1600, alt: "Balcony" },
      { src: "/images/listings/ajah-3-bed-terrace-duplex/17.webp", width: 1200, height: 1600, alt: "Estate sports court" },
    ],
  },
  {
    slug: "vgc-5-bed-luxury-duplex",
    ref: "BB-01",
    name: "5 Bed Luxury Duplex",
    area: "VGC",
    location: "VGC, Lekki",
    type: "Detached duplex",
    beds: 5,
    status: "For sale",
    price: "₦550M",
    priceValue: 550_000_000,
    title: "Governor’s Consent / Building Approval",
    photos: [
      { src: "/images/listings/vgc-5-bed-luxury-duplex/01.webp", width: 862, height: 993, alt: "Front elevation" },
      { src: "/images/listings/vgc-5-bed-luxury-duplex/02.webp", width: 1213, height: 1600, alt: "Kitchen" },
      { src: "/images/listings/vgc-5-bed-luxury-duplex/03.webp", width: 1213, height: 1600, alt: "Living room" },
      { src: "/images/listings/vgc-5-bed-luxury-duplex/04.webp", width: 1213, height: 1600, alt: "Living area" },
      { src: "/images/listings/vgc-5-bed-luxury-duplex/05.webp", width: 1213, height: 1600, alt: "Living room and staircase" },
      { src: "/images/listings/vgc-5-bed-luxury-duplex/06.webp", width: 1213, height: 1600, alt: "Bedroom" },
      { src: "/images/listings/vgc-5-bed-luxury-duplex/07.webp", width: 1213, height: 1600, alt: "Living room" },
      { src: "/images/listings/vgc-5-bed-luxury-duplex/08.webp", width: 1213, height: 1600, alt: "Living area" },
      { src: "/images/listings/vgc-5-bed-luxury-duplex/09.webp", width: 1213, height: 1600, alt: "Home gym" },
      { src: "/images/listings/vgc-5-bed-luxury-duplex/10.webp", width: 1213, height: 1600, alt: "Double-height void with chandelier" },
      { src: "/images/listings/vgc-5-bed-luxury-duplex/11.webp", width: 1213, height: 1600, alt: "Bathroom" },
    ],
  },
  {
    slug: "2nd-toll-gate-5-bed-luxury-duplex",
    ref: "BB-02",
    name: "5 Bed Luxury Duplex",
    area: "2nd Toll Gate",
    location: "2nd Toll Gate, Lekki",
    type: "Detached duplex",
    beds: 5,
    status: "For sale",
    price: "₦480M",
    priceValue: 480_000_000,
    title: "Governor’s Consent / Building Approval",
    photos: [
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex/01.webp", width: 695, height: 1042, alt: "Front elevation" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex/02.webp", width: 1200, height: 1600, alt: "Kitchen" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex/03.webp", width: 1200, height: 1600, alt: "Stair void with pendant lighting" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex/04.webp", width: 1200, height: 1600, alt: "Bedroom" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex/05.webp", width: 1200, height: 1600, alt: "Living area" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex/06.webp", width: 1200, height: 1600, alt: "Plunge pool" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex/07.webp", width: 1200, height: 1600, alt: "Living area" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex/08.webp", width: 1200, height: 1600, alt: "Bathroom" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex/09.webp", width: 1200, height: 1600, alt: "Hallway and staircase" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex/10.webp", width: 1200, height: 1600, alt: "Bedroom" },
    ],
  },
  {
    slug: "2nd-toll-gate-5-bed-luxury-duplex-ii",
    ref: "BB-03",
    name: "5 Bed Luxury Duplex",
    area: "2nd Toll Gate",
    location: "2nd Toll Gate, Lekki",
    type: "Detached duplex",
    beds: 5,
    status: "For sale",
    price: "₦480M",
    priceValue: 480_000_000,
    title: "Governor’s Consent / Building Approval",
    photos: [
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex-ii/01.webp", width: 684, height: 991, alt: "Front elevation" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex-ii/02.webp", width: 1200, height: 1600, alt: "Kitchen" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex-ii/03.webp", width: 1200, height: 1600, alt: "Landing" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex-ii/04.webp", width: 1200, height: 1600, alt: "Double-height living room" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex-ii/05.webp", width: 1200, height: 1600, alt: "Living room" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex-ii/06.webp", width: 1200, height: 1600, alt: "Bathroom" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex-ii/07.webp", width: 1200, height: 1600, alt: "Living area" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex-ii/08.webp", width: 1200, height: 1600, alt: "Bedroom" },
      { src: "/images/listings/2nd-toll-gate-5-bed-luxury-duplex-ii/09.webp", width: 1200, height: 1600, alt: "Plunge pool" },
    ],
  },
  {
    slug: "2nd-toll-gate-4-bed-luxury-duplex",
    ref: "BB-04",
    name: "4 Bed Luxury Duplex",
    area: "2nd Toll Gate",
    location: "2nd Toll Gate, Lekki",
    type: "Detached duplex",
    beds: 4,
    status: "For sale",
    price: "₦260M",
    priceValue: 260_000_000,
    title: "Governor’s Consent / Building Approval",
    photos: [
      { src: "/images/listings/2nd-toll-gate-4-bed-luxury-duplex/01.webp", width: 1086, height: 991, alt: "Front elevation" },
      { src: "/images/listings/2nd-toll-gate-4-bed-luxury-duplex/02.webp", width: 1200, height: 1600, alt: "Living room and staircase" },
      { src: "/images/listings/2nd-toll-gate-4-bed-luxury-duplex/03.webp", width: 1200, height: 1600, alt: "Bedroom" },
      { src: "/images/listings/2nd-toll-gate-4-bed-luxury-duplex/04.webp", width: 1200, height: 1600, alt: "Bedroom" },
      { src: "/images/listings/2nd-toll-gate-4-bed-luxury-duplex/05.webp", width: 1200, height: 1600, alt: "Kitchen" },
      { src: "/images/listings/2nd-toll-gate-4-bed-luxury-duplex/06.webp", width: 1200, height: 1600, alt: "Bathroom" },
      { src: "/images/listings/2nd-toll-gate-4-bed-luxury-duplex/07.webp", width: 1200, height: 1600, alt: "Living room and staircase" },
      { src: "/images/listings/2nd-toll-gate-4-bed-luxury-duplex/08.webp", width: 1200, height: 1600, alt: "Walk-in wardrobe" },
      { src: "/images/listings/2nd-toll-gate-4-bed-luxury-duplex/09.webp", width: 1200, height: 1600, alt: "Bathroom" },
      { src: "/images/listings/2nd-toll-gate-4-bed-luxury-duplex/10.webp", width: 1200, height: 1600, alt: "Bedroom" },
    ],
  },
];

export const getListing = (slug: string) => listings.find((l) => l.slug === slug);

/** Newest first, by reference number (BB-05 before BB-04). Use for any ordered list of homes. */
export const latestListings: Listing[] = [...listings].sort((a, b) => b.ref.localeCompare(a.ref, "en", { numeric: true }));

/** Short form of a listing's title, for chips: "Governor’s Consent / Building Approval" → "Governor’s Consent". */
export const titleShort = (l: Listing) => l.title.split("/")[0].trim();
