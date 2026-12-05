import { after, type NextRequest } from "next/server";
import { API_URL } from "@/lib/api";
import { ADMIN_COOKIE } from "@/lib/admin";

/** Headers the API needs to identify the visitor (IP, browser, location). */
const ADMIN_MARKED_COOKIE = "jm_admin_marked";

const FORWARDED = [
  "user-agent",
  "x-forwarded-for",
  "x-real-ip",
  "cf-connecting-ip",
  "cf-ipcountry",
  "cf-ipcity",
  "x-vercel-ip-country",
  "x-vercel-ip-city",
  "x-vercel-ip-country-region",
];

/**
 * Same-origin endpoint for the site's analytics. Answers at once and forwards
 * the event to the API after the response. A browser with an admin session is
 * never counted; its connection is marked so its other visits are skipped too.
 */
export async function POST(request: NextRequest) {
  const body = await request.text();
  if (!body || body.length > 20_000) return new Response(null, { status: 204 });

  const headers: Record<string, string> = {};
  for (const name of FORWARDED) {
    const value = request.headers.get(name);
    if (value) headers[name] = value;
  }
  const adminToken = request.cookies.get(ADMIN_COOKIE)?.value;
  // The admin's connection only needs to be reported once a day, not on every event
  const markAdmin = !!adminToken && !request.cookies.has(ADMIN_MARKED_COOKIE);

  after(async () => {
    try {
      if (adminToken) {
        if (!markAdmin) return;
        await fetch(`${API_URL}/v1/analytics/admin-connection`, {
          method: "POST",
          headers: { ...headers, Authorization: `Bearer ${adminToken}` },
        });
        return;
      }
      await fetch(`${API_URL}/v1/analytics/track`, {
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body,
      });
    } catch {
      // Analytics must never break the site
    }
  });

  const response = new Response(null, { status: 204 });
  if (markAdmin) {
    response.headers.append("Set-Cookie", `${ADMIN_MARKED_COOKIE}=1; Path=/; Max-Age=86400; HttpOnly; SameSite=Lax`);
  }
  return response;
}
