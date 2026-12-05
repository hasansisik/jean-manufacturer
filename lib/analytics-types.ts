/** Analytics data types and labels for the dashboard — safe to import from Client Components. */

export type RangePreset = "today" | "yesterday" | "7d" | "14d" | "30d" | "90d" | "365d" | "all";

/** Either a preset or a custom day range (YYYY-MM-DD, Istanbul days). */
export type DateRangeQuery = { preset: RangePreset; startDate?: undefined; endDate?: undefined } | { preset?: undefined; startDate: string; endDate: string };

export const RANGE_PRESETS: { value: RangePreset; label: string }[] = [
  { value: "today", label: "Bugün" },
  { value: "yesterday", label: "Dün" },
  { value: "7d", label: "Son 7 gün" },
  { value: "14d", label: "Son 14 gün" },
  { value: "30d", label: "Son 30 gün" },
  { value: "90d", label: "Son 90 gün" },
  { value: "365d", label: "Son 1 yıl" },
  { value: "all", label: "Tüm zamanlar" },
];

export const rangeKey = (r: DateRangeQuery) => (r.startDate ? `${r.startDate}_${r.endDate}` : r.preset!);

export type SourceCategory = "ai" | "organic" | "social" | "direct" | "referral" | "campaign";

export const SOURCE_CATEGORY_LABELS: Record<SourceCategory, string> = {
  organic: "Arama motoru",
  ai: "Yapay zekâ",
  social: "Sosyal medya",
  referral: "Yönlendiren site",
  campaign: "Kampanya",
  direct: "Doğrudan",
};

export const CONVERSION_LABELS: Record<string, string> = {
  contact_submit: "Teklif formu gönderildi",
  quote_cta: "Teklif al / İletişim tıklaması",
  whatsapp_click: "WhatsApp tıklaması",
  phone_click: "Telefon tıklaması",
  email_click: "E-posta tıklaması",
  ai_summary: "AI ile özetle",
};

export const DEVICE_LABELS: Record<string, string> = {
  desktop: "Masaüstü",
  mobile: "Mobil",
  tablet: "Tablet",
  other: "Diğer",
};

export type Visitor = {
  _id: string;
  visitorId: string;
  ip?: string;
  country?: string;
  countryCode?: string;
  city?: string;
  region?: string;
  device?: string;
  browser?: string;
  os?: string;
  language?: string;
  siteLocale?: string;
  timezone?: string;
  screen?: string;
  userAgent?: string;
  isBot?: boolean;
  botName?: string | null;
  humanVerifiedAt?: string | null;
  trafficSource?: { category?: SourceCategory; label?: string; referrer?: string; query?: string; aiEngine?: string };
  utm?: Record<string, string>;
  firstPage?: string;
  lastPage?: string;
  visitCount?: number;
  pageViewsCount?: number;
  eventsCount?: number;
  lastActiveAt?: string;
  createdAt?: string;
};

export type AnalyticsEvent = {
  _id: string;
  visitorId: string;
  visitor?: Visitor | null;
  eventType: "page_view" | "click" | "conversion";
  eventName: string;
  pageUrl: string;
  page?: string;
  locale?: string;
  buttonText?: string | null;
  elementId?: string | null;
  targetUrl?: string | null;
  country?: string;
  city?: string;
  createdAt: string;
};

export type NamedCount = { name: string; count: number; views?: number; hits?: number };

export type TimelinePoint = { date: string; pageviews: number; visitors: number; events: number; conversions: number };

export type PeriodTotals = { visitors: number; pageviews: number; conversions: number; bounceRate: number };

export type AnalyticsOverview = {
  range: { start: string; end: string; hourly: boolean; previous: { start: string; end: string } };
  onlineCount: number;
  stats: PeriodTotals & {
    newVisitors: number;
    returningVisitors: number;
    uniquePageviews: number;
    clicks: number;
    pagesPerVisitor: number;
    avgDuration: number;
    leads: number;
    newLeads: number;
  };
  previous: PeriodTotals;
  timeline: TimelinePoint[];
  topPages: { page: string; views: number; visitors: number; locales: { locale: string; views: number }[] }[];
  entryPages: { page: string; count: number }[];
  exitPages: { page: string; count: number }[];
  topButtons: { buttonText: string; page: string; targetUrl?: string; clicks: number; uniqueClicks: number }[];
  conversions: { key: string; count: number; uniqueCount: number; breakdown: { name: string; count: number }[] }[];
  sources: { label: string; category: SourceCategory; count: number; queries: string[] }[];
  devices: NamedCount[];
  browsers: NamedCount[];
  os: NamedCount[];
  locales: NamedCount[];
  languages: NamedCount[];
  countries: { country: string; code: string; count: number }[];
  cities: { city: string; country: string; code: string; region?: string; count: number }[];
  hours: { hour: number; count: number }[];
  weekdays: { day: number; count: number }[];
  bots: NamedCount[];
  pageTitles: Record<string, string>;
  trackingEnabled: boolean;
};

export type Realtime = { onlineCount: number; activeVisitors: Visitor[]; recentEvents: AnalyticsEvent[] };

export type VisitorType = "human" | "bot";
export type VisitorFilters = { type: VisitorType; page: number; search: string; category: SourceCategory | "" };
export type VisitorList = { total: number; page: number; limit: number; visitors: Visitor[] };

export type EventKind = "" | "page" | "action" | "conversion";
export type EventFilters = { kind: EventKind; page: number; search: string };
export type EventList = { total: number; page: number; limit: number; events: AnalyticsEvent[] };

export type VisitorTimeline = { visitor: Visitor; events: AnalyticsEvent[] };

/** Drill-down: who reached a page, clicked a button or converted. */
export type ActorsQuery =
  | { kind: "page"; page: string; title: string }
  | { kind: "button"; page: string; buttonText: string; title: string }
  | { kind: "conversion"; key: string; title: string };
export type Actor = { visitorId: string; visitor: Visitor | null; count: number; firstAt: string; lastAt: string; lastPageUrl: string };
export type ActorList = { totalPeople: number; totalEvents: number; actors: Actor[] };

/** Turkish names of the site's pages. */
const PAGE_NAMES: Record<string, string> = {
  "/": "Ana sayfa",
  "/about": "Hakkımızda",
  "/private-label": "Private label",
  "/collections": "Koleksiyonlar",
  "/production": "Üretim",
  "/contact": "İletişim",
  "/blog": "Blog",
};

export function pageLabel(page: string, titles: Record<string, string> = {}) {
  if (PAGE_NAMES[page]) return PAGE_NAMES[page];
  if (titles[page]) return titles[page];
  const category = /^\/blog\/category\/(.+)$/.exec(page);
  if (category) return `Blog kategorisi: ${category[1]}`;
  const post = /^\/blog\/(.+)$/.exec(page);
  if (post) return `Blog: ${post[1]}`;
  return page;
}

/** "TR" → 🇹🇷 */
export const flagOf = (code?: string) =>
  code && /^[A-Za-z]{2}$/.test(code)
    ? String.fromCodePoint(...code.toUpperCase().split("").map((c) => 0x1f1a5 + c.charCodeAt(0)))
    : "🌐";

export const formatDuration = (seconds: number) => {
  if (!seconds) return "0 sn";
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return m ? `${m} dk ${s} sn` : `${s} sn`;
};
