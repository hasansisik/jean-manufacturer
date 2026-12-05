/**
 * Browser-side analytics client. Events go to our own /api/track route (same
 * origin), which forwards them to the API with the visitor's IP, user agent and
 * geo headers. The admin session cookie is checked there, so logged-in admins
 * are never counted.
 */

export type ConversionKey = "contact_submit" | "whatsapp_click" | "phone_click" | "email_click" | "ai_summary" | "quote_cta";

type Payload = {
  eventType?: "page_view" | "click" | "conversion" | "engagement";
  eventName?: string;
  pageUrl?: string;
  buttonText?: string;
  elementId?: string;
  targetUrl?: string;
  metadata?: Record<string, unknown>;
};

const VISITOR_KEY = "jm_vid";
const REFERRER_KEY = "jm_ref";
const UTM_KEY = "jm_utm";

const safe = <T,>(fn: () => T, fallback: T): T => {
  try {
    return fn();
  } catch {
    return fallback;
  }
};

function visitorId(): string {
  let id = safe(() => localStorage.getItem(VISITOR_KEY), null);
  if (!id) {
    id = `v_${Date.now().toString(36)}_${crypto.getRandomValues(new Uint32Array(2)).join("").slice(0, 12)}`;
    safe(() => localStorage.setItem(VISITOR_KEY, id!), undefined);
  }
  return id;
}

/** The external page that brought the visitor in (kept for the whole tab session). */
function initialReferrer(): string {
  const stored = safe(() => sessionStorage.getItem(REFERRER_KEY), null);
  if (stored !== null) return stored;
  const ref = document.referrer && !document.referrer.includes(location.hostname) ? document.referrer : "";
  safe(() => sessionStorage.setItem(REFERRER_KEY, ref), undefined);
  return ref;
}

/** UTM parameters of the landing URL (kept for the tab session). */
function utmParams(): Record<string, string> {
  const stored = safe(() => sessionStorage.getItem(UTM_KEY), null);
  if (stored) return safe(() => JSON.parse(stored), {});
  const params = new URLSearchParams(location.search);
  const utm: Record<string, string> = {};
  for (const key of ["source", "medium", "campaign", "term", "content"]) {
    const value = params.get(`utm_${key}`);
    if (value) utm[key] = value;
  }
  if (!utm.source && params.get("gclid")) Object.assign(utm, { source: "google", medium: "cpc" });
  if (!utm.source && params.get("fbclid")) utm.source = "facebook";
  safe(() => sessionStorage.setItem(UTM_KEY, JSON.stringify(utm)), undefined);
  return utm;
}

export function track(payload: Payload) {
  if (typeof window === "undefined") return;
  const send = () => {
    const body = JSON.stringify({
      visitorId: visitorId(),
      eventType: payload.eventType ?? "page_view",
      eventName: payload.eventName,
      pageUrl: payload.pageUrl ?? location.pathname,
      buttonText: payload.buttonText,
      elementId: payload.elementId,
      targetUrl: payload.targetUrl,
      metadata: payload.metadata,
      referrer: initialReferrer(),
      utm: utmParams(),
      language: navigator.language,
      timezone: safe(() => Intl.DateTimeFormat().resolvedOptions().timeZone, ""),
      screen: `${screen.width}x${screen.height}`,
      // Selenium, Puppeteer and Playwright set this; the API counts such visitors as bots
      webdriver: navigator.webdriver === true,
    });
    if (navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) return;
    fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
  };
  // Conversions go out immediately (the page may change right after)
  if (payload.eventType === "conversion") send();
  else if ("requestIdleCallback" in window) window.requestIdleCallback(send, { timeout: 2000 });
  else setTimeout(send, 0);
}

export function trackConversion(key: ConversionKey, label?: string, targetUrl?: string) {
  track({ eventType: "conversion", elementId: key, eventName: key, buttonText: label, targetUrl });
}
