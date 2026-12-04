import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApiError } from "@/lib/api";
import { adminFetch, type AdminCategory } from "@/lib/admin";
import PageHeader from "@/components/admin/PageHeader";
import CategoryEditor from "@/components/admin/CategoryEditor";

export const metadata: Metadata = { title: "Kategoriyi düzenle" };

export default async function EditCategoryPage({ params }: PageProps<"/dashboard/categories/[id]">) {
  const { id } = await params;
  let category: AdminCategory;
  try {
    category = (await adminFetch<{ category: AdminCategory }>(`/categories/admin/${id}`)).category;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
  const name = category.translations.en?.name ?? category.slug;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Panel", href: "/dashboard" }, { label: "Kategoriler", href: "/dashboard/categories" }, { label: name }]}
        title={name}
      />
      <CategoryEditor key={category._id} category={category} />
    </>
  );
}
