export const locales = ["en", "tr", "fr", "es", "it", "zh", "nl", "az", "de"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Native language names shown in the language switcher. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  tr: "Türkçe",
  fr: "Français",
  es: "Español",
  it: "Italiano",
  zh: "中文",
  nl: "Nederlands",
  az: "Azərbaycanca",
  de: "Deutsch",
};

/** BCP 47 tags used for <html lang> and date formatting. */
export const localeTags: Record<Locale, string> = {
  en: "en",
  tr: "tr",
  fr: "fr",
  es: "es",
  it: "it",
  zh: "zh-CN",
  nl: "nl",
  az: "az",
  de: "de",
};

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Prefix an internal path with the locale: ("/about", "fr") → "/fr/about". */
export function localizeHref(href: string, locale: Locale) {
  if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}

export function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(localeTags[locale]).format(value);
}
