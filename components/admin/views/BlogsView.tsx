"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, type FormEvent } from "react";
import { Plus, Search } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  blogsActions,
  blogsSelectors,
  fetchBlogs,
  selectBlogsState,
  type BlogStatusFilter,
} from "@/lib/store/slices/blogsSlice";
import { categoriesSelectors, fetchCategories, selectCategoriesState } from "@/lib/store/slices/categoriesSlice";
import PageHeader from "@/components/admin/PageHeader";
import BlogRowActions from "@/components/admin/BlogRowActions";
import { ErrorBlock, LoadingBlock } from "@/components/admin/AsyncState";
import { formatDate } from "@/components/admin/format";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/ui/table";

const STATUS_TABS: { value: BlogStatusFilter; label: string }[] = [
  { value: "", label: "Tümü" },
  { value: "published", label: "Yayında" },
  { value: "draft", label: "Taslak" },
];

/** `initialStatus` comes from the URL (?status=…) so overview cards can deep-link a filter. */
export default function BlogsView({ initialStatus }: { initialStatus: BlogStatusFilter }) {
  const dispatch = useAppDispatch();
  const blogsState = useAppSelector(selectBlogsState);
  const blogs = useMemo(() => blogsSelectors.selectAll(blogsState), [blogsState]);
  const categoriesState = useAppSelector(selectCategoriesState);
  const { filters, status, error } = blogsState;

  const categoryName = useMemo(
    () => Object.fromEntries(categoriesSelectors.selectAll(categoriesState).map((c) => [c.slug, c.name])),
    [categoriesState],
  );

  // Apply the URL filter once when the page opens
  useEffect(() => {
    dispatch(blogsActions.filtersChanged({ status: initialStatus }));
  }, [dispatch, initialStatus]);

  // (Re)load whenever the filters change — the thunk skips already-loaded filters
  useEffect(() => {
    dispatch(fetchBlogs());
  }, [dispatch, filters]);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const onSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(blogsActions.filtersChanged({ search: String(new FormData(e.currentTarget).get("search") ?? "") }));
  };

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Panel", href: "/dashboard" }, { label: "Blog yazıları" }]}
        title="Blog yazıları"
        description="Yazıları oluşturun, düzenleyin, yayınlayın veya silin."
        actions={
          <Button asChild>
            <Link href="/dashboard/blogs/new">
              <Plus />
              Yeni yazı
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex w-fit rounded-lg bg-muted p-1">
            {STATUS_TABS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => dispatch(blogsActions.filtersChanged({ status: f.value }))}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                  filters.status === f.value
                    ? "bg-background font-medium shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <form onSubmit={onSearch} className="relative w-full sm:w-72">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input name="search" defaultValue={filters.search} placeholder="Başlık veya slug ara…" className="pl-8" />
          </form>
        </div>

        {status === "failed" ? (
          <ErrorBlock message={error ?? "Yazılar alınamadı."} onRetry={() => dispatch(fetchBlogs())} />
        ) : status !== "succeeded" && blogs.length === 0 ? (
          <LoadingBlock />
        ) : (
          <Card className={`py-0 transition-opacity ${status === "loading" ? "opacity-60" : ""}`}>
            <CardContent className="px-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-4">Yazı</TableHead>
                    <TableHead className="hidden lg:table-cell">Kategori</TableHead>
                    <TableHead className="hidden md:table-cell">Diller</TableHead>
                    <TableHead>Durum</TableHead>
                    <TableHead className="hidden sm:table-cell">Güncellendi</TableHead>
                    <TableHead className="w-12 pr-4" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {blogs.map((b) => (
                    <TableRow key={b.id}>
                      <TableCell className="pl-4">
                        <div className="flex items-center gap-3">
                          <div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-muted">
                            <Image src={b.coverImage} alt="" fill sizes="48px" className="object-cover" />
                          </div>
                          <div className="min-w-0">
                            <Link href={`/dashboard/blogs/${b.id}`} className="line-clamp-1 font-medium hover:underline">
                              {b.title}
                            </Link>
                            <div className="truncate text-xs text-muted-foreground">/{b.slug}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">{categoryName[b.category] ?? b.category}</TableCell>
                      <TableCell className="hidden md:table-cell">
                        <span className="text-xs uppercase text-muted-foreground">{b.locales.join(" · ")}</span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={b.isPublished ? "default" : "secondary"}>
                          {b.isPublished ? "Yayında" : "Taslak"}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden text-muted-foreground sm:table-cell">
                        {formatDate(b.updatedAt)}
                      </TableCell>
                      <TableCell className="pr-4 text-right">
                        <BlogRowActions id={b.id} slug={b.slug} title={b.title} isPublished={b.isPublished} />
                      </TableCell>
                    </TableRow>
                  ))}
                  {blogs.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="py-16 text-center text-muted-foreground">
                        Yazı bulunamadı.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
}
