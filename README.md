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

Brand colours (black, white and greys) are CSS variables at the top of `src/app/globals.css`.

Photography is the client's own (`public/images`); listing exteriors are cropped from their listing flyers.

## Hero video

The home hero plays `public/videos/hero-ajah.mp4` (the first 16s of the Ajah walk-through, muted), set by
`heroVideo` in `src/lib/content.ts`. Set `heroVideo` to `null` to go back to the photo slideshow. Keep hero videos
short (10–20s), silent and under ~10 MB.

## Listings

Listings and their photos live in `src/lib/listings.ts`; each listing's photos are in
`public/images/listings/<slug>/`, with the flyer as `01.jpg`.
