// Builds 1200×630 JPEG share cards (WhatsApp, LinkedIn, X…) for every listing
// in public/og/<slug>.jpg from its cover photo. Run after adding a listing:
//   node scripts/og-images.mjs        (needs ImageMagick)
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/lib/listings.ts", import.meta.url), "utf8");
const blocks = src.split(/\n\s{2}\{\n/).slice(1);
for (const b of blocks) {
  const slug = b.match(/slug:\s*"([^"]+)"/)?.[1];
  const cover = b.match(/photos:\s*\[\s*\{\s*src:\s*"([^"]+)"/)?.[1];
  if (!slug || !cover) continue;
  execFileSync("convert", [
    `public${cover}`,
    "-resize", "1200x630^", "-gravity", "center", "-extent", "1200x630",
    "(", "-size", "1200x630", "gradient:rgba(0,0,0,0)-rgba(0,0,0,0.6)", ")", "-composite",
    "(", "public/logo-white.png", "-resize", "x96", ")",
    "-gravity", "southwest", "-geometry", "+56+48", "-composite",
    "-quality", "84", "-strip", `public/og/${slug}.jpg`,
  ]);
  console.log(`public/og/${slug}.jpg`);
}
