import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError, apiFetch } from "@/lib/api";

/** httpOnly cookie that holds the admin JWT issued by the API. */
export const ADMIN_COOKIE = "jm_admin_token";
export const ADMIN_COOKIE_MAX_AGE = 7 * 24 * 60 * 60; // matches the API token TTL

export async function getAdminToken() {
  return (await cookies()).get(ADMIN_COOKIE)?.value;
}

/**
 * Authenticated API call for the dashboard. Redirects to the login page when
 * there is no session or the API rejects the token.
 */
export async function adminFetch<T>(path: string, options: Parameters<typeof apiFetch>[1] = {}): Promise<T> {
  const token = await getAdminToken();
  if (!token) redirect("/admin-login");
  try {
    return await apiFetch<T>(path, { ...options, token });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) redirect("/admin-login?expired=1");
    throw error;
  }
}

export * from "@/lib/admin-types";
