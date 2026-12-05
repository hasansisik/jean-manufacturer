"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track, trackConversion, type ConversionKey } from "@/lib/analytics";

const ENGAGED_KEY = "jm_engaged";

/** Contact links count as conversions; everything else is a normal click. */
function conversionOf(href: string): ConversionKey | null {
  const h = href.toLowerCase();
  if (h.startsWith("tel:")) return "phone_click";
  if (h.startsWith("mailto:")) return "email_click";
  if (h.includes("wa.me/") || h.includes("whatsapp.com")) return "whatsapp_click";
  if (/^\/[a-z]{2}\/contact\/?$/.test(h) || h === "/contact") return "quote_cta";
  return null;
}

/**
 * Records page views, clicks and the first real interaction of each visit.
 * Rendered once in the site layout; renders nothing.
 */
export default function AnalyticsTracker() {
  const pathname = usePathname();

  // Page views (client-side navigations included)
  useEffect(() => {
    if (pathname) track({ eventType: "page_view", pageUrl: pathname });
  }, [pathname]);

  // Human check: bots open pages but do not move a pointer, touch, scroll a wheel or press keys.
  // Until this arrives the API treats a new visitor as an unverified bot and leaves it out of every count.
  useEffect(() => {
    try {
      if (sessionStorage.getItem(ENGAGED_KEY) === "1") return;
    } catch {}
    const types = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown"] as const;
    let sent = false;
    const cleanup = () => types.forEach((t) => window.removeEventListener(t, onEngage, true));
    function onEngage(e: Event) {
      if (sent || !e.isTrusted) return;
      sent = true;
      cleanup();
      try {
        sessionStorage.setItem(ENGAGED_KEY, "1");
      } catch {}
      track({ eventType: "engagement", eventName: "engagement" });
    }
    types.forEach((t) => window.addEventListener(t, onEngage, { passive: true, capture: true }));
    return cleanup;
  }, []);

  // Clicks on links and buttons
  useEffect(() => {
    let last = 0;
    const onClick = (e: MouseEvent) => {
      if (!e.isTrusted) return;
      const now = Date.now();
      if (now - last < 300) return;
      last = now;

      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a, button, [role='button'], [data-track]");
      if (!el || el.dataset.trackIgnore !== undefined) return;
      const href = el.getAttribute("href") ?? "";
      const text = (el.dataset.track || el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80);
      if (!text && !href) return;

      const conversion = conversionOf(href);
      if (conversion) {
        trackConversion(conversion, text || href, href);
        return;
      }
      const area = el.closest("header") ? "Header" : el.closest("footer") ? "Footer" : null;
      track({
        eventType: "click",
        eventName: area ? `${area}: ${text || href}` : text || href,
        buttonText: text || href,
        elementId: el.id || undefined,
        targetUrl: href || undefined,
      });
    };
    document.addEventListener("click", onClick, { capture: true, passive: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
