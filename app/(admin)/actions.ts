"use server";

import { cookies } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { updateTag } from "next/cache";
import { ApiError, apiFetch } from "@/lib/api";
import { ADMIN_COOKIE, ADMIN_COOKIE_MAX_AGE, adminFetch, type MessageStatus, type Translation } from "@/lib/admin";
import { BLOG_TAG } from "@/lib/blog";

export type ActionResult<T = undefined> = { ok: true; data?: T; message?: string } | { ok: false; error: string };

/** Turns API errors into a result; lets Next.js redirects (e.g. expired session) through. */
const fail = (error: unknown): { ok: false; error: string } => {
  unstable_rethrow(error);
  return { ok: false, error: error instanceof Error ? error.message : "Beklenmeyen bir hata oluştu." };
};

/* ------------------------------ Auth ------------------------------ */

export type LoginState = { error?: string; email?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "E-posta ve şifre zorunludur.", email };

  try {
    const { token } = await apiFetch<{ token: string }>("/auth/login", {
      method: "POST",
      body: { email, password },
    });
    (await cookies()).set(ADMIN_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: ADMIN_COOKIE_MAX_AGE,
    });
  } catch (error) {
    if (error instanceof ApiError && error.status < 500) return { error: error.message, email };
    return { error: "Sunucuya ulaşılamadı. API'nin çalıştığından emin olun.", email };
  }
  redirect("/dashboard");
}

export async function logout() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin-login");
}

/* ------------------------------ Blog ------------------------------ */

export type BlogInput = {
  slug: string;
  category: string;
  coverImage: { url: string; publicId?: string };
  isPublished: boolean;
  translations: Record<string, Translation>;
};

export async function saveBlog(id: string | null, input: BlogInput): Promise<ActionResult<{ id: string }>> {
  try {
    const res = await adminFetch<{ blog: { _id: string }; message: string }>(
      id ? `/blogs/admin/${id}` : "/blogs/admin",
      { method: id ? "PUT" : "POST", body: input },
    );
    updateTag(BLOG_TAG);
    return { ok: true, data: { id: res.blog._id }, message: res.message };
  } catch (error) {
    return fail(error);
  }
}

export async function setBlogPublished(id: string, isPublished: boolean): Promise<ActionResult> {
  try {
    const res = await adminFetch<{ message: string }>(`/blogs/admin/${id}/publish`, {
      method: "PATCH",
      body: { isPublished },
    });
    updateTag(BLOG_TAG);
    return { ok: true, message: res.message };
  } catch (error) {
    return fail(error);
  }
}

export async function deleteBlog(id: string): Promise<ActionResult> {
  try {
    const res = await adminFetch<{ message: string }>(`/blogs/admin/${id}`, { method: "DELETE" });
    updateTag(BLOG_TAG);
    return { ok: true, message: res.message };
  } catch (error) {
    return fail(error);
  }
}

/** Uploads an image to Cloudinary through the API. */
export async function uploadImage(formData: FormData): Promise<ActionResult<{ url: string; publicId: string }>> {
  const file = formData.get("image");
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Görsel seçilmedi." };
  try {
    const body = new FormData();
    body.append("image", file, file.name);
    const res = await adminFetch<{ image: { url: string; publicId: string } }>("/uploads/image", {
      method: "POST",
      body,
    });
    return { ok: true, data: res.image };
  } catch (error) {
    return fail(error);
  }
}

/* ---------------------------- Categories --------------------------- */

export type CategoryInput = {
  slug: string;
  order: number;
  translations: Record<string, { name?: string; description?: string }>;
};

export async function saveCategory(id: string | null, input: CategoryInput): Promise<ActionResult<{ id: string }>> {
  try {
    const res = await adminFetch<{ category: { _id: string }; message: string }>(
      id ? `/categories/admin/${id}` : "/categories/admin",
      { method: id ? "PUT" : "POST", body: input },
    );
    updateTag(BLOG_TAG);
    return { ok: true, data: { id: res.category._id }, message: res.message };
  } catch (error) {
    return fail(error);
  }
}

export async function deleteCategory(id: string): Promise<ActionResult> {
  try {
    const res = await adminFetch<{ message: string }>(`/categories/admin/${id}`, { method: "DELETE" });
    updateTag(BLOG_TAG);
    return { ok: true, message: res.message };
  } catch (error) {
    return fail(error);
  }
}

/* ----------------------------- Messages ---------------------------- */

export async function updateMessage(id: string, input: { status?: MessageStatus; note?: string }): Promise<ActionResult> {
  try {
    const res = await adminFetch<{ message: string }>(`/contact-messages/${id}`, { method: "PUT", body: input });
    return { ok: true, message: res.message };
  } catch (error) {
    return fail(error);
  }
}

export async function deleteMessage(id: string): Promise<ActionResult> {
  try {
    await adminFetch(`/contact-messages/${id}`, { method: "DELETE" });
  } catch (error) {
    return fail(error);
  }
  redirect("/dashboard/messages");
}
