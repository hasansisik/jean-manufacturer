import type { Metadata } from "next";
import BlogEditor from "@/components/admin/BlogEditor";

export const metadata: Metadata = { title: "Yeni yazı" };

export default function NewBlogPage() {
  return <BlogEditor />;
}
