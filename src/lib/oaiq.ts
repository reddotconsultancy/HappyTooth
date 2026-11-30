// OpenAI Ads Measurement Pixel helpers (browser side).
// The pixel itself is loaded in src/components/OpenAIPixel.tsx.

export const OPENAI_PIXEL_ID = "HN795kycFG7cKPjQQJ5L9s";

type OaiqFn = (...args: unknown[]) => void;

declare global {
 interface Window {
  oaiq?: OaiqFn & { q?: unknown[] };
 }
}

export type OaiqEvent = "appointment_scheduled" | "lead_created";

/** A unique id shared by the browser and server copies of one conversion, so OpenAI counts it once. */
export function newEventId(prefix: string): string {
 const rand =
  typeof crypto !== "undefined" && "randomUUID" in crypto
   ? crypto.randomUUID()
   : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
 return `${prefix}_${rand}`;
}

/** Send a conversion to OpenAI Ads. Never throws: tracking must not break the site. */
export function trackConversion(event: OaiqEvent, eventId: string): void {
 try {
  if (typeof window === "undefined" || typeof window.oaiq !== "function") return;
  window.oaiq("measure", event, { type: "customer_action" }, { event_id: eventId });
 } catch {
  // ignore
 }
}
