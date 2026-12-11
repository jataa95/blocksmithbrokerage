import { brand } from "./content";

export type EnquiryResult = "sent" | "mail-app" | "error";

/**
 * Sends a form to /api/enquiry. If the email service isn't set up yet, opens
 * the visitor's email app with the message filled in instead.
 */
export async function sendEnquiry(
  data: Record<string, string>,
  fallback: { subject: string; body: string },
): Promise<EnquiryResult> {
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) return "sent";
    if (res.status !== 503) return "error";
  } catch {
    return "error";
  }
  window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(fallback.subject)}&body=${encodeURIComponent(fallback.body)}`;
  return "mail-app";
}
