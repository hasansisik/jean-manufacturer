"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  categoryEditorActions as editor,
  loadCategory,
  saveCategory,
  selectCategoryEditor,
} from "@/lib/store/slices/categoryEditorSlice";
import PageHeader from "@/components/admin/PageHeader";
import { ErrorBlock, LoadingBlock } from "@/components/admin/AsyncState";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";
import { Textarea } from "@/components/admin/ui/textarea";

/** Category editor. Draft data lives in the `categoryEditor` Redux slice. `id` absent = new category. */
export default function CategoryEditor({ id }: { id?: string }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const s = useAppSelector(selectCategoryEditor);

  useEffect(() => {
    if (id) dispatch(loadCategory(id));
    else dispatch(editor.newDraft());
  }, [dispatch, id]);

  const update = (locale: Locale, field: "name" | "description", value: string) =>
    dispatch(editor.translationChanged({ locale, field, value }));

  const save = async () => {
    const result = await dispatch(saveCategory());
    if (saveCategory.fulfilled.match(result)) {
      toast.success(result.payload.message ?? "Kaydedildi.");
      router.push("/dashboard/categories");
    } else if (result.payload) toast.error(result.payload);
  };

  const title = id ? s.translations.en?.name || s.slug || "Kategori" : "Yeni kategori";
  const header = (
    <PageHeader
      crumbs={[{ label: "Panel", href: "/dashboard" }, { label: "Kategoriler", href: "/dashboard/categories" }, { label: title }]}
      title={title}
    />
  );

  const ready = id ? s.id === id && s.loadStatus === "succeeded" : s.loadStatus === "succeeded" && !s.id;
  if (!ready) {
    return (
      <>
        {header}
        <div className="p-6">
          {s.loadStatus === "failed" && id ? (
            <ErrorBlock message={s.error ?? "Kategori yüklenemedi."} onRetry={() => dispatch(loadCategory(id))} />
          ) : (
            <LoadingBlock rows={6} />
          )}
        </div>
      </>
    );
  }

  return (
    <>
      {header}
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
                    value={s.translations[l]?.name ?? ""}
                    onChange={(e) => update(l, "name", e.target.value)}
                  />
                  <Textarea
                    aria-label={`${localeNames[l]} açıklama`}
                    placeholder="Kısa açıklama (kategori sayfasında görünür)"
                    rows={2}
                    maxLength={300}
                    value={s.translations[l]?.description ?? ""}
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
                <Input id="slug" value={s.slug} onChange={(e) => dispatch(editor.slugChanged(e.target.value))} />
                <p className="text-xs text-muted-foreground">
                  /blog/category/{s.slug || "…"}
                  {id && " · değişirse bağlı yazılar da güncellenir"}
                </p>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="order">Sıra</Label>
                <Input
                  id="order"
                  type="number"
                  value={s.order}
                  onChange={(e) => dispatch(editor.orderChanged(Number(e.target.value) || 0))}
                />
                <p className="text-xs text-muted-foreground">Küçük sayı menüde önce gösterilir.</p>
              </div>
              <Button onClick={save} disabled={s.saveStatus === "loading"}>
                {s.saveStatus === "loading" ? <Loader2 className="animate-spin" /> : <Save />}
                {id ? "Değişiklikleri kaydet" : "Kategoriyi oluştur"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
