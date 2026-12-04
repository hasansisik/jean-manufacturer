import type { Metadata } from "next";
import BlogEditor from "@/components/admin/BlogEditor";

export const metadata: Metadata = { title: "Yazıyı düzenle" };

export default async function EditBlogPage({ params }: PageProps<"/dashboard/blogs/[id]">) {
  const { id } = await params;
  return <BlogEditor id={id} />;
}
