import type { Metadata } from "next";
import CategoriesView from "@/components/admin/views/CategoriesView";

export const metadata: Metadata = { title: "Kategoriler" };

export default function CategoriesPage() {
  return <CategoriesView />;
}
