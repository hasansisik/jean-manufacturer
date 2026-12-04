"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { saveCategory, type CategoryInput } from "@/app/(admin)/actions";
import { locales, localeNames, type Locale } from "@/i18n/config";
import type { AdminCategory } from "@/lib/admin-types";
import { slugify } from "@/components/admin/format";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";
import { Textarea } from "@/components/admin/ui/textarea";

type T = CategoryInput["translations"];

export default function CategoryEditor({ category }: { category?: AdminCategory }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [slug, setSlug] = useState(category?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(category));
  const [order, setOrder] = useState(category?.order ?? 0);
  const [translations, setTranslations] = useState<T>(() => ({
    ...Object.fromEntries(locales.map((l) => [l, {}])),
    ...(category?.translations as T | undefined),
  }));

  const update = (locale: Locale, field: "name" | "description", value: string) => {
    setTranslations((prev) => ({ ...prev, [locale]: { ...prev[locale], [field]: value } }));
    if (locale === "en" && field === "name" && !slugTouched) setSlug(slugify(value));
  };

  const save = () => {
    if (!translations.en?.name?.trim()) return void toast.error("İngilizce (EN) kategori adı zorunludur.");
    if (!slug) return void toast.error("Slug zorunludur.");
    startTransition(async () => {
      const res = await saveCategory(category?._id ?? null, { slug, order, translations });
      if (!res.ok) return void toast.error(res.error);
      toast.success(res.message ?? "Kaydedildi.");
      router.push("/dashboard/categories");
    });
  };

  return (
    <div className="grid gap-6 p-6 xl:grid-cols-[1fr_340px]">
      <Card>
        <CardHeader>
          <CardTitle>Ad ve açıklama</CardTitle>
          <CardDescription>İngilizce zorunludur; boş dillerde İngilizce ad gösterilir.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          {locales.map((l) => (
            <div key={l} className="grid gap-3 border-b pb-6 last:border-0 last:pb-0 md:grid-cols-[140px_1fr]">
              <div className="pt-2 text-sm font-medium">
                {localeNames[l]}
                {l === "en" && (
                  <Badge variant="outline" className="ml-2">
                    Zorunlu
                  </Badge>
                )}
              </div>
              <div className="grid gap-2">
                <Input
                  aria-label={`${localeNames[l]} ad`}
                  placeholder="Ad"
                  maxLength={80}
                  value={translations[l]?.name ?? ""}
                  onChange={(e) => update(l, "name", e.target.value)}
                />
                <Textarea
                  aria-label={`${localeNames[l]} açıklama`}
                  placeholder="Kısa açıklama (kategori sayfasında görünür)"
                  rows={2}
                  maxLength={300}
                  value={translations[l]?.description ?? ""}
                  onChange={(e) => update(l, "description", e.target.value)}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid content-start gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Ayarlar</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-5">
            <div className="grid gap-2">
              <Label htmlFor="slug">Slug (URL)</Label>
              <Input
                id="slug"
                value={slug}
                onChange={(e) => {
                  setSlug(slugify(e.target.value));
                  setSlugTouched(true);
                }}
              />
              <p className="text-xs text-muted-foreground">
                /blog/category/{slug || "…"}
                {category && " · değişirse bağlı yazılar da güncellenir"}
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="order">Sıra</Label>
              <Input id="order" type="number" value={order} onChange={(e) => setOrder(Number(e.target.value) || 0)} />
              <p className="text-xs text-muted-foreground">Küçük sayı menüde önce gösterilir.</p>
            </div>
            <Button onClick={save} disabled={pending}>
              {pending ? <Loader2 className="animate-spin" /> : <Save />}
              {category ? "Değişiklikleri kaydet" : "Kategoriyi oluştur"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
