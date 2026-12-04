import type { Metadata } from "next";
import CategoryEditor from "@/components/admin/CategoryEditor";

export const metadata: Metadata = { title: "Kategoriyi düzenle" };

export default async function EditCategoryPage({ params }: PageProps<"/dashboard/categories/[id]">) {
  const { id } = await params;
  return <CategoryEditor id={id} />;
}
