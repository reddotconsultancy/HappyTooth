// OpenAI Ads Conversions API (server side). Mirrors the browser pixel event
// using the same event id, so OpenAI de-duplicates the two copies.
// Does nothing unless OPENAI_ADS_CONVERSIONS_API_KEY is set.

import { OPENAI_PIXEL_ID } from "@/lib/oaiq";

export async function sendServerConversion(opts: {
 eventId: string;
 type: "appointment_scheduled" | "lead_created";
 sourceUrl?: string;
}): Promise<void> {
 const key = process.env.OPENAI_ADS_CONVERSIONS_API_KEY;
 if (!key) return;

 try {
  const res = await fetch(`https://bzr.openai.com/v1/events?pid=${OPENAI_PIXEL_ID}`, {
   method: "POST",
   headers: {
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
   },
   body: JSON.stringify({
    validate_only: false,
    events: [
     {
      id: opts.eventId,
      type: opts.type,
      timestamp_ms: Date.now(),
      source_url: opts.sourceUrl || "https://happytoothdental.in/contact",
      action_source: "web",
      data: { type: "customer_action" },
     },
    ],
   }),
   signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) {
   console.error("OpenAI Conversions API error:", res.status, await res.text().catch(() => ""));
  }
 } catch (err) {
  console.error("OpenAI Conversions API request failed:", err);
 }
}
