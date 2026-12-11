import { brand } from "@/lib/content";

/**
 * Website enquiries and newsletter sign-ups, emailed to the brokerage via
 * Resend (https://resend.com). Needs these environment variables on Vercel:
 *   RESEND_API_KEY  – API key from Resend (the domain must be verified there)
 *   ENQUIRY_TO      – optional, inbox that receives enquiries (default: brand email)
 *   ENQUIRY_FROM    – optional, sender (default: website@<site domain>)
 * Without a key it answers 503 and the form falls back to the visitor's email app.
 */

const LIMITS: Record<string, number> = {
  name: 120,
  email: 200,
  phone: 40,
  interest: 80,
  listing: 300,
  message: 5000,
};

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "not_configured" }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill the hidden "company" field.
  if (clean(body.company, 200)) return Response.json({ ok: true });

  const kind = body.kind === "newsletter" ? "newsletter" : "enquiry";
  const f = Object.fromEntries(
    Object.entries(LIMITS).map(([k, max]) => [k, clean(body[k], max)]),
  );
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))
    return Response.json({ error: "invalid_email" }, { status: 400 });
  if (kind === "enquiry" && !f.name)
    return Response.json({ error: "missing_name" }, { status: 400 });

  const subject =
    kind === "newsletter"
      ? `Newsletter sign-up: ${f.email}`
      : `Enquiry: ${f.interest || "General"}${f.listing ? ` — ${f.listing}` : ""}`;
  const rows =
    kind === "newsletter"
      ? [
          ["Email", f.email],
          ["Request", "Add to the monthly market insights list"],
        ]
      : [
          ["Name", f.name],
          ["Email", f.email],
          ["Phone", f.phone || "—"],
          ["Interested in", f.interest || "—"],
          ["Listing", f.listing || "—"],
          ["Message", f.message || "—"],
        ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<table style="font:15px/1.5 sans-serif">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#777;vertical-align:top">${k}</td><td style="white-space:pre-wrap">${escape(v)}</td></tr>`,
    )
    .join("")}</table>`;

  const host = new URL(req.url).hostname.replace(/^www\./, "");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from:
        process.env.ENQUIRY_FROM ??
        `${brand.legalName} website <website@${host}>`,
      to: (process.env.ENQUIRY_TO ?? brand.email)
        .split(",")
        .map((s) => s.trim()),
      reply_to: f.email,
      subject,
      text,
      html,
    }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return Response.json({ error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
