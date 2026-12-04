import type { Metadata } from "next";
import { adminFetch, type AdminCategoryRow } from "@/lib/admin";
import PageHeader from "@/components/admin/PageHeader";
import BlogEditor from "@/components/admin/BlogEditor";

export const metadata: Metadata = { title: "Yeni yazı" };

export default async function NewBlogPage() {
  const { categories } = await adminFetch<{ categories: AdminCategoryRow[] }>("/categories/admin");

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Panel", href: "/dashboard" }, { label: "Blog yazıları", href: "/dashboard/blogs" }, { label: "Yeni yazı" }]}
        title="Yeni yazı"
      />
      <BlogEditor categories={categories} />
    </>
  );
}
