import { defaultLocale, locales, localizeHref, type Locale } from "@/i18n/config";

/** Canonical + hreflang links for a locale-independent path such as "/about". */
export function alternates(path: string, locale: Locale) {
  return {
    canonical: localizeHref(path, locale),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, localizeHref(path, l)])),
      "x-default": localizeHref(path, defaultLocale),
    },
  };
}
