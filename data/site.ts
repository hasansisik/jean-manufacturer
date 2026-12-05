/**
 * Language-independent site data: contact details, media paths, numbers and
 * route structure. All translatable copy lives in i18n/dictionaries/<locale>.ts.
 *
 * Source: https://jean-manufacturer.com (IEC – Istanbul Export Center Ltd.)
 */
import type { Dictionary } from "@/i18n/dictionaries/en";

export const company = {
  name: "IEC",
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
  /** Played one after another, then from the start again. */
  videos: ["/videos/hero-1.mp4", "/videos/hero-2.mp4", "/videos/hero-3.mp4"],
  poster: "/images/heroes/production.jpg",
};

/** Numbers are formatted per locale at render time (10,000 / 10.000 / 10 000). */
export const stats: { key: keyof Dictionary["stats"]; value: number; suffix?: string }[] = [
  { key: "years", value: 30, suffix: "+" },
  { key: "capacity", value: 15000 },
  { key: "area", value: 700, suffix: " m²" },
];

export type CollectionKey = keyof Dictionary["collections"]["items"];

export const collectionImages: { key: CollectionKey; image: string }[] = [
  // Product photos from emolos.com (current range)
  { key: "skinny", image: "/images/collections/skinny.jpg" },
  { key: "slim", image: "/images/collections/slim.jpg" },
  { key: "ripped", image: "/images/collections/ripped.jpg" },
  { key: "cargo", image: "/images/collections/cargo.jpg" },
  { key: "black", image: "/images/collections/black.jpg" },
  { key: "light", image: "/images/collections/light.jpg" },
  { key: "jacket", image: "/images/collections/jacket.jpg" },
  { key: "shorts", image: "/images/collections/shorts.jpg" },
  // Jacquard denim jackets (IEC product shots)
  { key: "fashion", image: "/images/iec/jacket-jacquard-dark.jpg" },
  { key: "more", image: "/images/iec/jacket-jacquard-light.jpg" },
  // No newer photo yet
  { key: "vintage", image: "/images/gallery/9.jpeg" },
];

export const productionUnitKeys: (keyof Dictionary["units"]["items"])[] = [
  "pattern",
  "cutting",
  "embroidery",
  "sewing",
  "washing",
  "packing",
];

export const companyPhotos = ["/images/iec/showroom.jpg", "/images/iec/meeting.jpg", "/images/iec/reception.jpg"];

// "Son ürettiklerimiz": current product photos from emolos.com
export const gallery = [...Array.from({ length: 11 }, (_, i) => `/images/lookbook/${i + 1}.jpg`), "/images/lookbook/12-slim.jpg"];
