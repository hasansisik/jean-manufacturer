"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { saveBlog, type BlogInput } from "@/app/(admin)/actions";
import { locales, localeNames, type Locale } from "@/i18n/config";
import type { AdminBlog, AdminCategoryRow, Translation } from "@/lib/admin-types";
import ImageUpload from "@/components/admin/ImageUpload";
import MarkdownPreview from "@/components/admin/MarkdownPreview";
import { formatDate, slugify } from "@/components/admin/format";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/admin/ui/select";
import { Switch } from "@/components/admin/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/admin/ui/tabs";
import { Textarea } from "@/components/admin/ui/textarea";

type Props = { blog?: AdminBlog; categories: AdminCategoryRow[] };

const emptyTranslations = () => Object.fromEntries(locales.map((l) => [l, {}])) as Record<Locale, Translation>;

export default function BlogEditor({ blog, categories }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const [slug, setSlug] = useState(blog?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(blog));
  const [category, setCategory] = useState(blog?.category ?? categories[0]?.slug ?? "");
  const [cover, setCover] = useState<BlogInput["coverImage"] | null>(blog?.coverImage ?? null);
  const [isPublished, setIsPublished] = useState(blog?.isPublished ?? false);
  const [translations, setTranslations] = useState<Record<Locale, Translation>>(() => ({
    ...emptyTranslations(),
    ...(blog?.translations as Record<Locale, Translation> | undefined),
  }));
  const [preview, setPreview] = useState(false);
  const [dirty, setDirty] = useState(false);

  // Warn before leaving with unsaved changes
  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const update = (locale: Locale, field: keyof Translation, value: string) => {
    setDirty(true);
    setTranslations((prev) => ({ ...prev, [locale]: { ...prev[locale], [field]: value } }));
    if (locale === "en" && field === "title" && !slugTouched) setSlug(slugify(value));
  };

  const filled = useMemo(
    () => Object.fromEntries(locales.map((l) => [l, Boolean(translations[l]?.title?.trim())])) as Record<Locale, boolean>,
    [translations],
  );

  const save = () => {
    const en = translations.en;
    if (!en.title?.trim() || !en.excerpt?.trim() || !en.content?.trim()) {
      toast.error("İngilizce (EN) başlık, özet ve içerik zorunludur.");
      return;
    }
    if (!slug) return void toast.error("Slug zorunludur.");
    if (!category) return void toast.error("Kategori seçin.");
    if (!cover?.url) return void toast.error("Kapak görseli yükleyin.");

    startTransition(async () => {
      const res = await saveBlog(blog?._id ?? null, { slug, category, coverImage: cover, isPublished, translations });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      setDirty(false);
      toast.success(res.message ?? "Kaydedildi.");
      if (!blog && res.data) router.replace(`/dashboard/blogs/${res.data.id}`);
    });
  };

  return (
    <div className="grid gap-6 p-6 xl:grid-cols-[1fr_340px]">
      {/* Content in 9 languages */}
      <Card>
        <CardHeader>
          <CardTitle>İçerik</CardTitle>
          <CardDescription>
            İngilizce zorunludur. Boş bırakılan dillerde site İngilizce metni gösterir.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="en">
            <TabsList className="h-auto flex-wrap justify-start">
              {locales.map((l) => (
                <TabsTrigger key={l} value={l} className="gap-1.5 uppercase">
                  {l}
                  <span
                    className={`size-1.5 rounded-full ${filled[l] ? "bg-emerald-500" : "bg-muted-foreground/30"}`}
                    aria-hidden
                  />
                </TabsTrigger>
              ))}
            </TabsList>

            {locales.map((l) => {
              const t = translations[l] ?? {};
              return (
                <TabsContent key={l} value={l} className="mt-6 grid gap-5">
                  <p className="text-sm text-muted-foreground">
                    {localeNames[l]} {l === "en" && <Badge variant="outline" className="ml-2">Zorunlu</Badge>}
                  </p>
                  <div className="grid gap-2">
                    <Label htmlFor={`title-${l}`}>Başlık</Label>
                    <Input
                      id={`title-${l}`}
                      value={t.title ?? ""}
                      maxLength={200}
                      onChange={(e) => update(l, "title", e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor={`excerpt-${l}`}>Özet</Label>
                    <Textarea
                      id={`excerpt-${l}`}
                      rows={3}
                      maxLength={500}
                      value={t.excerpt ?? ""}
                      onChange={(e) => update(l, "excerpt", e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor={`content-${l}`}>İçerik (Markdown)</Label>
                      <div className="inline-flex rounded-md bg-muted p-0.5 text-xs">
                        {["Yaz", "Önizle"].map((label, i) => (
                          <button
                            key={label}
                            type="button"
                            onClick={() => setPreview(i === 1)}
                            className={`rounded px-2.5 py-1 ${preview === (i === 1) ? "bg-background font-medium shadow-sm" : "text-muted-foreground"}`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    {preview ? (
                      <div className="min-h-80 rounded-md border p-4">
                        <MarkdownPreview value={t.content ?? ""} />
                      </div>
                    ) : (
                      <Textarea
                        id={`content-${l}`}
                        rows={18}
                        className="font-mono text-sm"
                        placeholder={"## Ara başlık\n\nParagraf metni…\n\n- Liste maddesi"}
                        value={t.content ?? ""}
                        onChange={(e) => update(l, "content", e.target.value)}
                      />
                    )}
                    <p className="text-xs text-muted-foreground">
                      ## ara başlık · **kalın** · - liste · [bağlantı](https://…)
                    </p>
                  </div>
                  <div className="grid gap-4 rounded-lg border p-4">
                    <p className="text-sm font-medium">SEO (isteğe bağlı)</p>
                    <div className="grid gap-2">
                      <Label htmlFor={`metaTitle-${l}`}>Meta başlık</Label>
                      <Input
                        id={`metaTitle-${l}`}
                        value={t.metaTitle ?? ""}
                        maxLength={200}
                        placeholder={t.title}
                        onChange={(e) => update(l, "metaTitle", e.target.value)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor={`metaDescription-${l}`}>Meta açıklama</Label>
                      <Textarea
                        id={`metaDescription-${l}`}
                        rows={2}
                        maxLength={500}
                        placeholder={t.excerpt}
                        value={t.metaDescription ?? ""}
                        onChange={(e) => update(l, "metaDescription", e.target.value)}
                      />
                    </div>
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </CardContent>
      </Card>

      {/* Settings */}
      <div className="grid content-start gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Yayın</CardTitle>
            {blog && <CardDescription>Son güncelleme: {formatDate(blog.updatedAt, true)}</CardDescription>}
          </CardHeader>
          <CardContent className="grid gap-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <Label htmlFor="published">Sitede yayınla</Label>
                <p className="text-xs text-muted-foreground">Kapalıyken taslak olarak saklanır.</p>
              </div>
              <Switch
                id="published"
                checked={isPublished}
                onCheckedChange={(v) => {
                  setIsPublished(v);
                  setDirty(true);
                }}
              />
            </div>
            <Button onClick={save} disabled={pending}>
              {pending ? <Loader2 className="animate-spin" /> : <Save />}
              {blog ? "Değişiklikleri kaydet" : "Yazıyı oluştur"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Kapak görseli</CardTitle>
          </CardHeader>
          <CardContent>
            <ImageUpload
              value={cover}
              onChange={(v) => {
                setCover(v);
                setDirty(true);
              }}
            />
          </CardContent>
        </Card>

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
                  setDirty(true);
                }}
              />
              <p className="truncate text-xs text-muted-foreground">/blog/{slug || "…"}</p>
            </div>
            <div className="grid gap-2">
              <Label>Kategori</Label>
              {categories.length === 0 ? (
                <p className="text-sm text-muted-foreground">Önce bir kategori oluşturun.</p>
              ) : (
                <Select
                  value={category}
                  onValueChange={(v) => {
                    setCategory(v);
                    setDirty(true);
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Kategori seçin" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c.slug} value={c.slug}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
