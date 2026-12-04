import type { MessageStatus } from "@/lib/admin-types";

export const formatDate = (iso?: string, withTime = false) =>
  iso
    ? new Intl.DateTimeFormat("tr-TR", {
        day: "numeric",
        month: "short",
        year: "numeric",
        ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
      }).format(new Date(iso))
    : "—";

export const messageStatusVariant: Record<MessageStatus, "default" | "secondary" | "outline" | "destructive"> = {
  Yeni: "default",
  Okundu: "secondary",
  Yanıtlandı: "outline",
  Arşivlendi: "outline",
  Spam: "destructive",
};

/** Turkish-aware slug: "Kot Pantolon Rehberi" → "kot-pantolon-rehberi". */
export function slugify(value: string) {
  const map: Record<string, string> = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u", ə: "e" };
  return value
    .toLowerCase()
    .replace(/[çğıİöşüə]/g, (ch) => map[ch] ?? ch)
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-")
    .replace(/^-|-$/g, "");
}
