import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { BlogContent } from "@/content/blog/en";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("@/i18n/dictionaries/en").then((m) => m.default),
  tr: () => import("@/i18n/dictionaries/tr").then((m) => m.default),
  fr: () => import("@/i18n/dictionaries/fr").then((m) => m.default),
  es: () => import("@/i18n/dictionaries/es").then((m) => m.default),
  it: () => import("@/i18n/dictionaries/it").then((m) => m.default),
  zh: () => import("@/i18n/dictionaries/zh").then((m) => m.default),
  nl: () => import("@/i18n/dictionaries/nl").then((m) => m.default),
  az: () => import("@/i18n/dictionaries/az").then((m) => m.default),
  de: () => import("@/i18n/dictionaries/de").then((m) => m.default),
};

const blogContent: Record<Locale, () => Promise<BlogContent>> = {
  en: () => import("@/content/blog/en").then((m) => m.default),
  tr: () => import("@/content/blog/tr").then((m) => m.default),
  fr: () => import("@/content/blog/fr").then((m) => m.default),
  es: () => import("@/content/blog/es").then((m) => m.default),
  it: () => import("@/content/blog/it").then((m) => m.default),
  zh: () => import("@/content/blog/zh").then((m) => m.default),
  nl: () => import("@/content/blog/nl").then((m) => m.default),
  az: () => import("@/content/blog/az").then((m) => m.default),
  de: () => import("@/content/blog/de").then((m) => m.default),
};

/** Current locale from the root `[lang]` segment. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()]();
}

export async function getBlogContent(): Promise<BlogContent> {
  return blogContent[await getLocale()]();
}
