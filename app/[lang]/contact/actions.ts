"use server";

import { isLocale } from "@/i18n/config";
import { apiFetch } from "@/lib/api";

export type ContactInput = Partial<
  Record<"name" | "email" | "phone" | "company" | "country" | "product" | "quantity" | "message" | "website" | "locale", string>
>;

const FIELDS = ["name", "email", "phone", "company", "country", "product", "quantity", "message", "website"] as const;

/** Saves a quote request to the database via the API. Called by the contact Redux thunk. */
export async function submitContact(input: ContactInput): Promise<{ ok: true; data: null } | { ok: false; error: string }> {
  const body: Record<string, string> = {};
  for (const key of FIELDS) {
    const value = input[key];
    if (typeof value === "string" && value.trim()) body[key] = value.trim().slice(0, 5000);
  }
  if (input.locale && isLocale(input.locale)) body.locale = input.locale;

  if (!body.name || !body.email || !body.message) return { ok: false, error: "missing-fields" };

  try {
    await apiFetch("/contact-messages/submit", { method: "POST", body });
    return { ok: true, data: null };
  } catch (error) {
    console.error("İletişim formu gönderilemedi:", (error as Error).message);
    return { ok: false, error: "api-error" };
  }
}
