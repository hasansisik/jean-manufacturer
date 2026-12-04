import type { Metadata } from "next";
import PageHeader from "@/components/admin/PageHeader";
import CategoryEditor from "@/components/admin/CategoryEditor";

export const metadata: Metadata = { title: "Yeni kategori" };

export default function NewCategoryPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Panel", href: "/dashboard" }, { label: "Kategoriler", href: "/dashboard/categories" }, { label: "Yeni kategori" }]}
        title="Yeni kategori"
      />
      <CategoryEditor />
    </>
  );
}
