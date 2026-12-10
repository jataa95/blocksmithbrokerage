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

Set `NEXT_PUBLIC_SITE_URL` to the live domain (for example `https://blocsmithbrokerage.com`) so share cards,
the sitemap and structured data use it; on Vercel the production URL is used when it is not set.

## Hero video

The home hero plays `public/videos/hero-ajah.mp4`, set by `heroVideo` in `src/lib/content.ts`. On first visit
the film opens from a small window while a counter tracks how much of it has buffered; repeat visits in the same
session open straight to the hero. On desktop the film plays in an arched window at its native 720p, with a
blurred copy (`hero-ajah-ambient.mp4`) filling the frame behind it; on phones it plays full-screen.

The hero film is a 16s seamless loop, encoded at native resolution (never upscaled):

```
ffmpeg -i source.mp4 -an -c:v libx264 -profile:v high -preset slower -tune film -crf 20 -pix_fmt yuv420p -movflags +faststart hero.mp4
```

Set `heroVideo` to `null` to go back to the photo slideshow. Keep hero videos short (10–20s), silent and under ~10 MB.

## Listings

Listings and their photos live in `src/lib/listings.ts`; each listing's photos are in
`public/images/listings/<slug>/`, with the cover (a clean exterior, no text) as `01.webp`.
