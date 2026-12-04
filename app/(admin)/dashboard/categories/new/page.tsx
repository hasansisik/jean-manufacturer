import type { Metadata } from "next";
import CategoryEditor from "@/components/admin/CategoryEditor";

export const metadata: Metadata = { title: "Yeni kategori" };

export default function NewCategoryPage() {
  return <CategoryEditor />;
}
