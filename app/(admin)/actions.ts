"use server";

/**
 * Server Actions = the dashboard's API layer. Redux thunks (lib/store) call
 * these; they run on the server, attach the admin token from the httpOnly
 * cookie and return plain serializable results that reducers store.
 */

import { cookies } from "next/headers";
import { unstable_rethrow } from "next/navigation";
import { updateTag } from "next/cache";
import { ApiError, apiFetch } from "@/lib/api";
import {
  ADMIN_COOKIE,
  ADMIN_COOKIE_MAX_AGE,
  adminFetch,
  type AdminBlog,
  type AdminBlogRow,
  type AdminCategory,
  type AdminCategoryRow,
  type ContactMessage,
  type DashboardStats,
  type MessageList,
  type MessageStatus,
  type Translation,
} from "@/lib/admin";
import { BLOG_TAG } from "@/lib/blog";
import type {
  ActorList,
  ActorsQuery,
  AnalyticsOverview,
  DateRangeQuery,
  EventFilters,
  EventList,
  Realtime,
  VisitorFilters,
  VisitorList,
  VisitorTimeline,
} from "@/lib/analytics-types";

export type ActionResult<T = undefined> = { ok: true; data: T; message?: string } | { ok: false; error: string };

const ok = <T,>(data: T, message?: string): ActionResult<T> => ({ ok: true, data, message });

/** Turns API errors into a result; lets Next.js redirects (e.g. expired session) through. */
const fail = (error: unknown): { ok: false; error: string } => {
  unstable_rethrow(error);
  return { ok: false, error: error instanceof Error ? error.message : "Beklenmeyen bir hata oluştu." };
};

const run = async <T,>(fn: () => Promise<ActionResult<T>>): Promise<ActionResult<T>> => {
  try {
    return await fn();
  } catch (error) {
    return fail(error);
  }
};

/* ------------------------------ Auth ------------------------------ */

export type AdminProfile = { name: string; email: string };

export async function login(email: string, password: string): Promise<ActionResult<AdminProfile>> {
  if (!email.trim() || !password) return { ok: false, error: "E-posta ve şifre zorunludur." };
  try {
    const { token, admin } = await apiFetch<{ token: string; admin: AdminProfile }>("/auth/login", {
      method: "POST",
      body: { email: email.trim(), password },
    });
    (await cookies()).set(ADMIN_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: ADMIN_COOKIE_MAX_AGE,
    });
    return ok({ name: admin.name, email: admin.email });
  } catch (error) {
    if (error instanceof ApiError && error.status < 500) return { ok: false, error: error.message };
    return { ok: false, error: "Sunucuya ulaşılamadı. API'nin çalıştığından emin olun." };
  }
}

export async function logout(): Promise<ActionResult<null>> {
  (await cookies()).delete(ADMIN_COOKIE);
  return ok(null);
}

export const getMe = async () =>
  run(async () => ok((await adminFetch<{ admin: AdminProfile }>("/auth/me")).admin));

/* ------------------------------ Stats ------------------------------ */

export const getStats = async () => run(async () => ok(await adminFetch<DashboardStats>("/admin/stats")));

/* ------------------------------ Blog ------------------------------ */

export type BlogInput = {
  slug: string;
  category: string;
  coverImage: { url: string; publicId?: string };
  isPublished: boolean;
  translations: Record<string, Translation>;
};

export async function getBlogs(filters: { status?: string; search?: string }) {
  const q = new URLSearchParams(
    Object.entries(filters).filter((e): e is [string, string] => Boolean(e[1])),
  );
  return run(async () => ok((await adminFetch<{ blogs: AdminBlogRow[] }>(`/blogs/admin?${q}`)).blogs));
}

export const getBlog = async (id: string) =>
  run(async () => ok((await adminFetch<{ blog: AdminBlog }>(`/blogs/admin/${id}`)).blog));

export async function saveBlog(id: string | null, input: BlogInput) {
  return run(async () => {
    const res = await adminFetch<{ blog: AdminBlog; message: string }>(id ? `/blogs/admin/${id}` : "/blogs/admin", {
      method: id ? "PUT" : "POST",
      body: input,
    });
    updateTag(BLOG_TAG);
    return ok(res.blog, res.message);
  });
}

export async function setBlogPublished(id: string, isPublished: boolean) {
  return run(async () => {
    const res = await adminFetch<{ blog: AdminBlog; message: string }>(`/blogs/admin/${id}/publish`, {
      method: "PATCH",
      body: { isPublished },
    });
    updateTag(BLOG_TAG);
    return ok({ id, isPublished: res.blog.isPublished, publishedAt: res.blog.publishedAt }, res.message);
  });
}

export async function deleteBlog(id: string) {
  return run(async () => {
    const res = await adminFetch<{ message: string }>(`/blogs/admin/${id}`, { method: "DELETE" });
    updateTag(BLOG_TAG);
    return ok(id, res.message);
  });
}

/** Uploads an image to Cloudinary through the API. */
export async function uploadImage(formData: FormData) {
  const file = formData.get("image");
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Görsel seçilmedi." } as const;
  return run(async () => {
    const body = new FormData();
    body.append("image", file, file.name);
    const res = await adminFetch<{ image: { url: string; publicId: string } }>("/uploads/image", {
      method: "POST",
      body,
    });
    return ok(res.image);
  });
}

/* ---------------------------- Categories --------------------------- */

export type CategoryInput = {
  slug: string;
  order: number;
  translations: Record<string, { name?: string; description?: string }>;
};

export const getCategories = async () =>
  run(async () => ok((await adminFetch<{ categories: AdminCategoryRow[] }>("/categories/admin")).categories));

export const getCategory = async (id: string) =>
  run(async () => ok((await adminFetch<{ category: AdminCategory }>(`/categories/admin/${id}`)).category));

export async function saveCategory(id: string | null, input: CategoryInput) {
  return run(async () => {
    const res = await adminFetch<{ category: AdminCategory; message: string }>(
      id ? `/categories/admin/${id}` : "/categories/admin",
      { method: id ? "PUT" : "POST", body: input },
    );
    updateTag(BLOG_TAG);
    return ok(res.category, res.message);
  });
}

export async function deleteCategory(id: string) {
  return run(async () => {
    const res = await adminFetch<{ message: string }>(`/categories/admin/${id}`, { method: "DELETE" });
    updateTag(BLOG_TAG);
    return ok(id, res.message);
  });
}

/* ----------------------------- Messages ---------------------------- */

export async function getMessages(params: { status?: string; search?: string; page?: number }) {
  const q = new URLSearchParams({ limit: "20", page: String(params.page ?? 1) });
  if (params.status) q.set("status", params.status);
  if (params.search) q.set("search", params.search);
  return run(async () => {
    const { messages, total, currentPage, totalPages } = await adminFetch<MessageList>(`/contact-messages?${q}`);
    return ok({ messages, total, currentPage: Number(currentPage), totalPages });
  });
}

export const getMessage = async (id: string) =>
  run(async () => ok((await adminFetch<{ message: ContactMessage }>(`/contact-messages/${id}`)).message));

export async function updateMessage(id: string, input: { status?: MessageStatus; note?: string }) {
  return run(async () => {
    const res = await adminFetch<{ data: ContactMessage; message: string }>(`/contact-messages/${id}`, {
      method: "PUT",
      body: input,
    });
    return ok(res.data, res.message);
  });
}

export async function deleteMessage(id: string) {
  return run(async () => {
    const res = await adminFetch<{ message: string }>(`/contact-messages/${id}`, { method: "DELETE" });
    return ok(id, res.message);
  });
}

/* ---------------------------- Analytics ---------------------------- */

const qs = (params: Record<string, string | number | undefined>) =>
  new URLSearchParams(
    Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== "")
      .map(([k, v]) => [k, String(v)]),
  ).toString();

const rangeParams = (r: DateRangeQuery) => (r.startDate ? { startDate: r.startDate, endDate: r.endDate } : { preset: r.preset });

export const getAnalyticsOverview = async (range: DateRangeQuery) =>
  run(async () => {
    const data = await adminFetch<AnalyticsOverview & { success?: boolean }>(`/analytics/overview?${qs(rangeParams(range))}`);
    delete data.success;
    return ok(data as AnalyticsOverview);
  });

export const getAnalyticsRealtime = async () =>
  run(async () => {
    const { onlineCount, activeVisitors, recentEvents } = await adminFetch<Realtime>("/analytics/realtime");
    return ok({ onlineCount, activeVisitors, recentEvents });
  });

export const getAnalyticsVisitors = async (range: DateRangeQuery, f: VisitorFilters) =>
  run(async () => {
    const { total, page, limit, visitors } = await adminFetch<VisitorList>(
      `/analytics/visitors?${qs({ ...rangeParams(range), type: f.type, page: f.page, search: f.search, category: f.category, limit: 25 })}`,
    );
    return ok({ total, page, limit, visitors });
  });

export const getAnalyticsEvents = async (range: DateRangeQuery, f: EventFilters) =>
  run(async () => {
    const { total, page, limit, events } = await adminFetch<EventList>(
      `/analytics/events?${qs({ ...rangeParams(range), kind: f.kind, page: f.page, search: f.search, limit: 25 })}`,
    );
    return ok({ total, page, limit, events });
  });

export const getVisitorTimeline = async (visitorId: string) =>
  run(async () => {
    const { visitor, events } = await adminFetch<VisitorTimeline>(`/analytics/visitors/${encodeURIComponent(visitorId)}/timeline`);
    return ok({ visitor, events });
  });

export const getAnalyticsActors = async (range: DateRangeQuery, q: ActorsQuery) =>
  run(async () => {
    const params =
      q.kind === "page"
        ? { kind: "page", page: q.page }
        : q.kind === "button"
          ? { kind: "button", page: q.page, buttonText: q.buttonText }
          : { kind: "conversion", key: q.key };
    const { totalPeople, totalEvents, actors } = await adminFetch<ActorList>(`/analytics/events/actors?${qs({ ...rangeParams(range), ...params })}`);
    return ok({ totalPeople, totalEvents, actors });
  });

export const setAnalyticsTracking = async (enabled: boolean) =>
  run(async () => {
    const { trackingEnabled } = await adminFetch<{ trackingEnabled: boolean }>("/analytics/toggle-tracking", { method: "POST", body: { enabled } });
    return ok(trackingEnabled, trackingEnabled ? "Takip açıldı." : "Takip durduruldu.");
  });

export const clearAnalytics = async () =>
  run(async () => {
    await adminFetch("/analytics/clear-data", { method: "DELETE" });
    return ok(null, "Analitik verileri silindi.");
  });
