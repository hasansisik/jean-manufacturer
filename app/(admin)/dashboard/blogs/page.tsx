import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { adminFetch, type AdminBlogRow, type AdminCategoryRow } from "@/lib/admin";
import PageHeader from "@/components/admin/PageHeader";
import BlogRowActions from "@/components/admin/BlogRowActions";
import { formatDate } from "@/components/admin/format";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/ui/table";

export const metadata: Metadata = { title: "Blog yazıları" };

const filters = [
  { value: "", label: "Tümü" },
  { value: "published", label: "Yayında" },
  { value: "draft", label: "Taslak" },
];

export default async function BlogsPage({ searchParams }: PageProps<"/dashboard/blogs">) {
  const sp = await searchParams;
  const status = typeof sp.status === "string" ? sp.status : "";
  const search = typeof sp.search === "string" ? sp.search : "";

  const q = new URLSearchParams({ ...(status ? { status } : {}), ...(search ? { search } : {}) });
  const [{ blogs }, { categories }] = await Promise.all([
    adminFetch<{ blogs: AdminBlogRow[] }>(`/blogs/admin?${q}`),
    adminFetch<{ categories: AdminCategoryRow[] }>("/categories/admin"),
  ]);
  const categoryName = Object.fromEntries(categories.map((c) => [c.slug, c.name]));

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
            {filters.map((f) => (
              <Link
                key={f.value}
                href={`/dashboard/blogs${f.value ? `?status=${f.value}` : ""}`}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                  status === f.value ? "bg-background font-medium shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
              </Link>
            ))}
          </div>
          <form className="relative w-full sm:w-72">
            {status && <input type="hidden" name="status" value={status} />}
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input name="search" defaultValue={search} placeholder="Başlık veya slug ara…" className="pl-8" />
          </form>
        </div>

        <Card className="py-0">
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
                    <TableCell className="hidden text-muted-foreground sm:table-cell">{formatDate(b.updatedAt)}</TableCell>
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
      </div>
    </>
  );
}
