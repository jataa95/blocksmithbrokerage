"use client";

import { useState, type FormEvent } from "react";
import { brand } from "@/lib/content";
import { sendEnquiry, type EnquiryResult } from "@/lib/enquiry";
import { listings } from "@/lib/listings";
import { ButtonInner, buttonClass } from "./Button";

const field =
  "w-full border-b border-line bg-transparent py-3 text-[16px] outline-none transition-colors placeholder:text-ink/35 focus:border-ink";

/**
 * Enquiry form. Sends through /api/enquiry; until the email service is set
 * up it opens the visitor's email app with the enquiry filled in.
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | EnquiryResult>(
    "idle",
  );

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(
      [...new FormData(form)].map(([k, v]) => [k, String(v)]),
    );
    const subject = `Enquiry: ${d.interest}${d.listing ? ` — ${d.listing}` : ""}`;
    const body = [
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Phone: ${d.phone || "—"}`,
      `Interested in: ${d.interest}`,
      d.listing ? `Listing: ${d.listing}` : "",
      "",
      d.message || "",
    ]
      .filter((l) => l !== "")
      .join("\n");
    setStatus("sending");
    const result = await sendEnquiry(
      { kind: "enquiry", ...d },
      { subject, body },
    );
    setStatus(result);
    if (result === "sent") form.reset();
  };

  return (
    <form onSubmit={onSubmit} className="relative grid gap-6 sm:grid-cols-2">
      <label className="block">
        <span className="t-label text-ink/60">Name</span>
        <input
          name="name"
          required
          autoComplete="name"
          className={field}
          placeholder="Your full name"
        />
      </label>
      <label className="block">
        <span className="t-label text-ink/60">Email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className={field}
          placeholder="you@example.com"
        />
      </label>
      <label className="block">
        <span className="t-label text-ink/60">Phone</span>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          className={field}
          placeholder="+234"
        />
      </label>
      <label className="block">
        <span className="t-label text-ink/60">I’m interested in</span>
        <select name="interest" className={field} defaultValue="Buying a home">
          <option>Buying a home</option>
          <option>Selling a property</option>
          <option>Leasing</option>
          <option>Investment advisory</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="t-label text-ink/60">
          A specific listing (optional)
        </span>
        <select name="listing" className={field} defaultValue="">
          <option value="">None in particular</option>
          {listings.map((l) => (
            <option
              key={l.slug}
              value={`${l.name}, ${l.location} (${l.ref}, ${l.price})`}
            >
              {l.ref} · {l.name}, {l.location} — {l.price}
            </option>
          ))}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="t-label text-ink/60">Message</span>
        <textarea
          name="message"
          rows={4}
          className={`${field} resize-none`}
          placeholder="Tell us what you’re looking for"
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        {/* Honeypot for spam bots; hidden from people and screen readers. */}
        <input
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-px w-px opacity-0"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className={buttonClass({ variant: "solid" })}
        >
          <ButtonInner>Send enquiry</ButtonInner>
        </button>
        <p className="text-[13px] text-ink/60" aria-live="polite">
          {
            {
              idle: "We usually reply within one working day.",
              sending: "Sending…",
              sent: "Thank you. Your enquiry has reached us, and we’ll reply within one working day.",
              "mail-app":
                "Your email app should now be open with your enquiry ready to send.",
              error: `Something went wrong. Please try again, or email ${brand.email}.`,
            }[status]
          }
        </p>
      </div>
    </form>
  );
}
