import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales, type Locale } from "@/i18n/config";

/** Pick the best supported locale from the Accept-Language header. */
function getLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";
  const preferred = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { lang } of preferred) {
    const match = locales.find((l) => l === lang);
    if (match) return match;
  }
  return defaultLocale;
}

const ADMIN_COOKIE = "jm_admin_token";

/** Redirect paths without a locale prefix: "/about" → "/de/about". */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin area is not localized. The dashboard requires a session cookie;
  // the token itself is verified against the API inside the dashboard layout.
  if (pathname === "/admin-login" || pathname.startsWith("/admin-login/")) return;
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    if (!request.cookies.has(ADMIN_COOKIE)) {
      return NextResponse.redirect(new URL("/admin-login", request.url));
    }
    return;
  }

  // Chinese was removed: send old /zh/... links to the English page (permanent)
  if (pathname === "/zh" || pathname.startsWith("/zh/")) {
    request.nextUrl.pathname = `/en${pathname.slice(3)}`;
    return NextResponse.redirect(request.nextUrl, 308);
  }

  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  request.nextUrl.pathname = `/${getLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (images, video, favicon…).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
