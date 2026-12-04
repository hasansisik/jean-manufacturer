/**
 * Language-independent site data: contact details, media paths, numbers and
 * route structure. All translatable copy lives in i18n/dictionaries/<locale>.ts.
 *
 * Source: https://jean-manufacturer.com (IEC – Istanbul Export Center Ltd.)
 */
import type { Dictionary } from "@/i18n/dictionaries/en";

export const company = {
  name: "EIC",
  legalName: "IEC – Istanbul Export Center Ltd.",
} as const;

export const contact = {
  address: "Kemer Mah. Kışla Cad. Devran Sok. No:1 Kat:3, Big World Center",
  city: "34230 Esenler / İstanbul / Türkiye",
  phone: "+90 212 551 34 44",
  phoneHref: "tel:+902125513444",
  fax: "+90 212 551 34 11",
  whatsapp: "+90 532 397 73 35",
  whatsappHref: "https://wa.me/905323977335",
  email: "info@jean-manufacturer.com",
  mapEmbed: "https://www.google.com/maps?q=Big+World+Center+Esenler+Istanbul&output=embed",
} as const;

export type NavKey = keyof Pick<
  Dictionary["nav"],
  "home" | "about" | "privateLabel" | "collections" | "production" | "blog" | "contact"
>;

export const navigation: { key: NavKey; href: string }[] = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "privateLabel", href: "/private-label" },
  { key: "collections", href: "/collections" },
  { key: "production", href: "/production" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/contact" },
];

export const hero = {
  video: "/videos/denim-hero.mp4",
  poster: "/images/hero-poster.jpg",
};

/** Numbers are formatted per locale at render time (10,000 / 10.000 / 10 000). */
export const stats: { key: keyof Dictionary["stats"]; value: number; suffix?: string }[] = [
  { key: "years", value: 30, suffix: "+" },
  { key: "capacity", value: 10000 },
  { key: "area", value: 600, suffix: " m²" },
  { key: "washing", value: 85 },
];

export type CollectionKey = keyof Dictionary["collections"]["items"];

export const collectionImages: { key: CollectionKey; image: string }[] = [
  { key: "skinny", image: "/images/gallery/7.jpeg" },
  { key: "ripped", image: "/images/gallery/2.jpeg" },
  { key: "vintage", image: "/images/gallery/9.jpeg" },
  { key: "black", image: "/images/gallery/10.jpeg" },
  { key: "light", image: "/images/gallery/11.jpeg" },
  { key: "fashion", image: "/images/gallery/4.jpeg" },
  { key: "shorts", image: "/images/gallery/13.jpeg" },
  { key: "more", image: "/images/gallery/15.jpeg" },
];

export const productionUnitKeys: (keyof Dictionary["units"]["items"])[] = [
  "pattern",
  "cutting",
  "embroidery",
  "sewing",
  "washing",
  "packing",
];

export const companyPhotos = ["/images/company/2.jpg", "/images/company/3.jpg", "/images/company/1.jpg"];

export const gallery = [1, 2, 3, 5, 6, 8, 9, 10, 11, 12, 16, 17].map((n) => `/images/gallery/${n}.jpeg`);
