"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { saveCategory } from "@/app/(admin)/actions";
import { locales, localeNames, type Locale } from "@/i18n/config";
import type { AdminCategory } from "@/lib/admin-types";
import { useAppDispatch, useAppSelector, useAppStore } from "@/lib/store/hooks";
import { categoryEditorActions as editor, selectCategoryEditor } from "@/lib/store/slices/categoryEditorSlice";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";
import { Textarea } from "@/components/admin/ui/textarea";

export default function CategoryEditor({ category }: { category?: AdminCategory }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const store = useAppStore();
  const dispatch = useAppDispatch();

  // Load the category into the Redux draft before the first render reads it.
  useState(() => store.dispatch(editor.loaded(category)));

  const { slug, order, translations } = useAppSelector(selectCategoryEditor);

  const update = (locale: Locale, field: "name" | "description", value: string) =>
    dispatch(editor.translationChanged({ locale, field, value }));

  const save = () => {
    if (!translations.en?.name?.trim()) return void toast.error("İngilizce (EN) kategori adı zorunludur.");
    if (!slug) return void toast.error("Slug zorunludur.");
    startTransition(async () => {
      const res = await saveCategory(category?._id ?? null, { slug, order, translations });
      if (!res.ok) return void toast.error(res.error);
      dispatch(editor.saved());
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
                onChange={(e) => dispatch(editor.slugChanged(e.target.value))}
              />
              <p className="text-xs text-muted-foreground">
                /blog/category/{slug || "…"}
                {category && " · değişirse bağlı yazılar da güncellenir"}
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="order">Sıra</Label>
              <Input id="order" type="number" value={order} onChange={(e) => dispatch(editor.orderChanged(Number(e.target.value) || 0))} />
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
