"use server";

import { isLocale } from "@/i18n/config";
import { apiFetch } from "@/lib/api";

export type ContactState = { status: "idle" | "success" | "error" };

const FIELDS = ["name", "email", "phone", "company", "country", "product", "quantity", "message", "website"] as const;

/** Saves a quote request to the database via the API. */
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const body: Record<string, string> = {};
  for (const key of FIELDS) {
    const value = formData.get(key);
    if (typeof value === "string" && value.trim()) body[key] = value.trim().slice(0, 5000);
  }
  const locale = String(formData.get("locale") ?? "");
  if (isLocale(locale)) body.locale = locale;

  if (!body.name || !body.email || !body.message) return { status: "error" };

  try {
    await apiFetch("/contact-messages/submit", { method: "POST", body });
    return { status: "success" };
  } catch (error) {
    console.error("İletişim formu gönderilemedi:", (error as Error).message);
    return { status: "error" };
  }
}
