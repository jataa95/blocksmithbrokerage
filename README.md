# Blocsmith Brokerage — marketing site

Luxury real-estate brokerage & advisory site for Lagos (sales, acquisitions, leasing, advisory).

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4 and Lenis smooth scrolling.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

All copy, listings, services, FAQs and contact details live in `src/lib/content.ts`.
Search for `TODO(client)` to find placeholders that must be confirmed before launch.

Brand colours (paper, ink, ivory, night and the gold accent) and the serif accent font are CSS variables at the
top of `src/app/globals.css`. In headings, wrap a word in asterisks (`Featured *residences.*`) to set it in the
serif italic accent.

Photography is the client's own (`public/images`), stored as WebP. Images are served exactly as stored
(`images.unoptimized` in `next.config.ts`, bypassing Vercel's image optimiser), so export new photos as WebP at
display size (around 2000px on the long edge, quality 80) before adding them. Listing covers are clean exteriors
cropped or retouched from the listing flyers, with no logo, price or text on them.

The site lives at https://www.blocsmithbrokerage.com (`PRODUCTION_URL` in `src/lib/site.ts`). Share cards, the
sitemap, robots.txt and structured data use it on production builds; Vercel previews use their own URL.
`NEXT_PUBLIC_SITE_URL` overrides both.

## Enquiries, analytics and launch settings

- **Enquiry and newsletter forms** post to `/api/enquiry`, which emails the brokerage through
  [Resend](https://resend.com). Set these in Vercel → Settings → Environment Variables:
  - `RESEND_API_KEY` (required; verify `blocsmithbrokerage.com` in Resend first)
  - `ENQUIRY_TO` (optional, comma-separated inboxes; defaults to `brand.email`)
  - `ENQUIRY_FROM` (optional; defaults to `Blocsmith Brokerage website <website@blocsmithbrokerage.com>`)

  Until the key is set, the forms open the visitor's email app instead, so no enquiry is lost.
- **Phone number**: `brand.phone` in `src/lib/content.ts`. While it is `null`, call buttons and
  phone links are hidden.
- **Share cards**: `public/og/default.jpg` and one per listing (`public/og/<slug>.jpg`). After adding
  a listing, run `node scripts/og-images.mjs` (needs ImageMagick).
- **Analytics**: Vercel Web Analytics (`@vercel/analytics`); enable it in the Vercel project's
  Analytics tab.
- **Privacy and terms** (`/privacy`, `/terms`) are a plain-language starting point; have a lawyer
  review them.
- `next.config.ts` adds security headers and sends `blocsmithbrokerage.com` to `www.`.

## Hero video

The home hero plays `public/videos/hero-ajah.mp4`, set by `heroVideo` in `src/lib/content.ts`. On first visit the logo shows on a dark
screen until enough of the film has buffered, then fades away to the film; repeat visits in the same
session open straight to the hero. The film plays full-screen on every device.
The current film is a 720p portrait phone clip, so it looks soft on large desktop screens; a landscape 1080p or 4K
clip of a property will make the desktop hero sharp.

The hero film is a 16s seamless loop, encoded at native resolution (never upscaled):

```
ffmpeg -i source.mp4 -an -c:v libx264 -profile:v high -preset slower -tune film -crf 20 -pix_fmt yuv420p -movflags +faststart hero.mp4
```

Set `heroVideo` to `null` to go back to the photo slideshow. Keep hero videos short (10–20s), silent and under ~10 MB.

## FAQs

FAQs live in `faqs` in `src/lib/content.ts`, each with a topic (`faqCategories`). Questions marked `home: true`
also appear in the short list on the home page; the FAQs page shows them all, with topic filters and search.

## Buttons

Use `<Button href variant>` from `src/components/Button.tsx` for links that look like buttons (`solid`, `outline`,
`light` for dark backgrounds, `glass` for secondary actions on dark backgrounds). For a `<button>`, give it
`buttonClass({...})` and put `<ButtonInner>` inside.

## Listings

Homes are shown newest first by reference (`latestListings`: BB-05 before BB-04). The home page features the
three newest; `/listings` has every home with search, area, bedroom and budget filters and a grid or list view.

Listings and their photos live in `src/lib/listings.ts`; each listing's photos are in
`public/images/listings/<slug>/`, with the cover (a clean exterior, no text) as `01.webp`.
