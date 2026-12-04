import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { blogCategories, posts } from "@/content/blog/meta";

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

function isUnknownBlogPath(pathname: string) {
  const [, , section, a, b] = pathname.replace(/\/$/, "").split("/");
  if (section !== "blog" || !a) return false;
  if (a === "category") return !b || !(blogCategories as readonly string[]).includes(b);
  return b !== undefined || !posts.some((p) => p.slug === a);
}

/** Redirect paths without a locale prefix: "/about" → "/de/about". */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) {
    // Unknown blog slugs/categories: answer with a real 404 status before streaming starts.
    if (isUnknownBlogPath(pathname)) {
      const url = request.nextUrl.clone();
      url.pathname = `/${pathname.split("/")[1]}/not-found`;
      return NextResponse.rewrite(url, { status: 404 });
    }
    return;
  }

  request.nextUrl.pathname = `/${getLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (images, video, favicon…).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
