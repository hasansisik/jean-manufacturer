"use server";

import { apiFetch } from "@/lib/api";

/** Counts an "AI summarize" click for a published post. */
export async function recordSummary(slug: string): Promise<{ ok: true; data: number } | { ok: false; error: string }> {
  try {
    const { summaryCount } = await apiFetch<{ summaryCount: number }>(
      `/blogs/slug/${encodeURIComponent(slug)}/summary`,
      { method: "POST" },
    );
    return { ok: true, data: summaryCount };
  } catch (error) {
    return { ok: false, error: (error as Error).message };
  }
}
