"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { toast } from "sonner";
import { ExternalLink, Loader2, Save } from "lucide-react";
import { locales, localeNames, type Locale } from "@/i18n/config";
import type { Translation } from "@/lib/admin-types";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  blogEditorActions as editor,
  loadBlog,
  saveBlog,
  selectBlogEditor,
  uploadContentImage,
  uploadCover,
} from "@/lib/store/slices/blogEditorSlice";
import { categoriesSelectors, fetchCategories, selectCategoriesState } from "@/lib/store/slices/categoriesSlice";
import PageHeader from "@/components/admin/PageHeader";
import ImageUpload from "@/components/admin/ImageUpload";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { ErrorBlock, LoadingBlock } from "@/components/admin/AsyncState";
import { formatDate } from "@/components/admin/format";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/admin/ui/select";
import { Switch } from "@/components/admin/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/admin/ui/tabs";
import { Textarea } from "@/components/admin/ui/textarea";

/** Blog editor. All draft data lives in the `blogEditor` Redux slice. `id` absent = new post. */
export default function BlogEditor({ id }: { id?: string }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const s = useAppSelector(selectBlogEditor);
  const categoriesState = useAppSelector(selectCategoriesState);
  const categories = useMemo(() => categoriesSelectors.selectAll(categoriesState), [categoriesState]);

  // Load the post (or start an empty draft) once per id
  useEffect(() => {
    if (id) dispatch(loadBlog(id));
    else dispatch(editor.newDraft());
  }, [dispatch, id]);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // New post: preselect the first category (does not mark the draft dirty)
  const firstCategory = categories[0]?.slug;
  useEffect(() => {
    if (!id && firstCategory) dispatch(editor.defaultCategorySet(firstCategory));
  }, [dispatch, id, firstCategory]);

  // Warn before leaving with unsaved changes
  useEffect(() => {
    if (!s.dirty) return;
    const handler = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [s.dirty]);

  const filled = useMemo(
    () => Object.fromEntries(locales.map((l) => [l, Boolean(s.translations[l]?.title?.trim())])) as Record<Locale, boolean>,
    [s.translations],
  );

  const update = (locale: Locale, field: keyof Translation, value: string) =>
    dispatch(editor.translationChanged({ locale, field, value }));

  const save = async () => {
    const result = await dispatch(saveBlog());
    if (saveBlog.fulfilled.match(result)) {
      toast.success(result.payload.message ?? "Kaydedildi.");
      if (!id) router.replace(`/dashboard/blogs/${result.payload.data._id}`);
    } else if (result.payload) toast.error(result.payload);
  };

  /** Image inside the article body → Cloudinary; the editor inserts the returned URL. */
  const uploadInline = async (file: File) => {
    const result = await dispatch(uploadContentImage(file));
    if (uploadContentImage.fulfilled.match(result)) return result.payload.data.url;
    if (result.payload) toast.error(result.payload);
    return null;
  };

  const upload = async (file: File) => {
    const result = await dispatch(uploadCover(file));
    if (uploadCover.fulfilled.match(result)) toast.success("Görsel yüklendi.");
    else if (result.payload) toast.error(result.payload);
  };

  const title = id ? s.translations.en?.title || s.slug || "Yazı" : "Yeni yazı";
  const header = (
    <PageHeader
      crumbs={[{ label: "Panel", href: "/dashboard" }, { label: "Blog yazıları", href: "/dashboard/blogs" }, { label: title }]}
      title={title}
      actions={
        id && s.isPublished && !s.dirty ? (
          <Button variant="outline" asChild>
            <a href={`/tr/blog/${s.slug}`} target="_blank" rel="noopener noreferrer">
              <ExternalLink />
              Sitede görüntüle
            </a>
          </Button>
        ) : undefined
      }
    />
  );

  // Wait until this post (or the new empty draft) is in the store
  const ready = id ? s.id === id && s.loadStatus === "succeeded" : s.loadStatus === "succeeded" && !s.id;
  if (!ready) {
    return (
      <>
        {header}
        <div className="p-6">
          {s.loadStatus === "failed" && id ? (
            <ErrorBlock message={s.error ?? "Yazı yüklenemedi."} onRetry={() => dispatch(loadBlog(id))} />
          ) : (
            <LoadingBlock rows={8} />
          )}
        </div>
      </>
    );
  }

  return (
    <>
      {header}
      <div className="grid gap-6 p-6 xl:grid-cols-[1fr_340px]">
        {/* Content in every language — overflow visible so the editor toolbar can stick while scrolling */}
        <Card className="overflow-visible!">
          <CardHeader>
            <CardTitle>İçerik</CardTitle>
            <CardDescription>İngilizce zorunludur. Boş bırakılan dillerde site İngilizce metni gösterir.</CardDescription>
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
                const t = s.translations[l] ?? {};
                return (
                  <TabsContent key={l} value={l} className="mt-6 grid gap-5">
                    <p className="text-sm text-muted-foreground">
                      {localeNames[l]}{" "}
                      {l === "en" && (
                        <Badge variant="outline" className="ml-2">
                          Zorunlu
                        </Badge>
                      )}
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
                      <Label>İçerik</Label>
                      {/* key: one editor instance per post + language */}
                      <RichTextEditor
                        key={`${s.id ?? "new"}-${l}`}
                        ariaLabel={`${localeNames[l]} içerik`}
                        value={t.content ?? ""}
                        onChange={(html) => update(l, "content", html)}
                        onUploadImage={uploadInline}
                        uploading={s.inlineUploadStatus === "loading"}
                        placeholder="Yazınızı buraya yazın. Bölümler için Başlık 2 / Başlık 3 kullanın…"
                      />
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
              {s.updatedAt && <CardDescription>Son güncelleme: {formatDate(s.updatedAt, true)}</CardDescription>}
            </CardHeader>
            <CardContent className="grid gap-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label htmlFor="published">Sitede yayınla</Label>
                  <p className="text-xs text-muted-foreground">Kapalıyken taslak olarak saklanır.</p>
                </div>
                <Switch
                  id="published"
                  checked={s.isPublished}
                  onCheckedChange={(v) => dispatch(editor.publishedChanged(v))}
                />
              </div>
              <Button onClick={save} disabled={s.saveStatus === "loading"}>
                {s.saveStatus === "loading" ? <Loader2 className="animate-spin" /> : <Save />}
                {id ? "Değişiklikleri kaydet" : "Yazıyı oluştur"}
              </Button>
              {s.dirty && <p className="text-center text-xs text-muted-foreground">Kaydedilmemiş değişiklikler var</p>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Kapak görseli</CardTitle>
            </CardHeader>
            <CardContent>
              <ImageUpload
                value={s.cover}
                uploading={s.uploadStatus === "loading"}
                onSelect={upload}
                onRemove={() => dispatch(editor.coverChanged(null))}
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
                <Input id="slug" value={s.slug} onChange={(e) => dispatch(editor.slugChanged(e.target.value))} />
                <p className="truncate text-xs text-muted-foreground">/blog/{s.slug || "…"}</p>
              </div>
              <div className="grid gap-2">
                <Label>Kategori</Label>
                {categories.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    {categoriesState.status === "succeeded" ? "Önce bir kategori oluşturun." : "Yükleniyor…"}
                  </p>
                ) : (
                  <Select value={s.category} onValueChange={(v) => dispatch(editor.categoryChanged(v))}>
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
    </>
  );
}
