import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { ApiError } from "@/lib/api";
import { adminFetch, type AdminBlog, type AdminCategoryRow } from "@/lib/admin";
import PageHeader from "@/components/admin/PageHeader";
import BlogEditor from "@/components/admin/BlogEditor";
import { Button } from "@/components/admin/ui/button";

export const metadata: Metadata = { title: "Yazıyı düzenle" };

async function loadBlog(id: string) {
  try {
    return (await adminFetch<{ blog: AdminBlog }>(`/blogs/admin/${id}`)).blog;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}

export default async function EditBlogPage({ params }: PageProps<"/dashboard/blogs/[id]">) {
  const { id } = await params;
  const [blog, { categories }] = await Promise.all([
    loadBlog(id),
    adminFetch<{ categories: AdminCategoryRow[] }>("/categories/admin"),
  ]);
  const title = blog.translations.en?.title ?? blog.slug;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Panel", href: "/dashboard" }, { label: "Blog yazıları", href: "/dashboard/blogs" }, { label: title }]}
        title={title}
        actions={
          blog.isPublished && (
            <Button variant="outline" asChild>
              <a href={`/tr/blog/${blog.slug}`} target="_blank" rel="noopener noreferrer">
                <ExternalLink />
                Sitede görüntüle
              </a>
            </Button>
          )
        }
      />
      <BlogEditor key={blog.updatedAt} blog={blog} categories={categories} />
    </>
  );
}
