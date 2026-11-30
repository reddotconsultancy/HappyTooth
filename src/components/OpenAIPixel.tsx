"use client";

import Script from "next/script";
import { useEffect } from "react";
import { OPENAI_PIXEL_ID, newEventId, trackConversion } from "@/lib/oaiq";

/**
 * Loads the OpenAI Ads Measurement Pixel on every page and records a
 * `lead_created` conversion whenever a visitor taps a phone (tel:) or
 * WhatsApp (wa.me) link anywhere on the site.
 */
export default function OpenAIPixel() {
 useEffect(() => {
  const onClick = (e: MouseEvent) => {
   const link = (e.target as Element | null)?.closest?.("a[href]");
   if (!link) return;
   const href = link.getAttribute("href") || "";
   if (href.startsWith("tel:")) {
    trackConversion("lead_created", newEventId("call"));
   } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) {
    trackConversion("lead_created", newEventId("whatsapp"));
   }
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
 }, []);

 return (
  <>
   <Script id="openai-pixel-init" strategy="afterInteractive">
    {`window.oaiq = window.oaiq || function () {
  (window.oaiq.q = window.oaiq.q || []).push(arguments);
};
oaiq("init", { pixelId: "${OPENAI_PIXEL_ID}" });`}
   </Script>
   <Script
    id="openai-pixel-sdk"
    src="https://bzrcdn.openai.com/sdk/oaiq.min.js"
    strategy="afterInteractive"
   />
  </>
 );
}
