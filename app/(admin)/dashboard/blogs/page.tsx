import type { Metadata } from "next";
import BlogsView from "@/components/admin/views/BlogsView";
import type { BlogStatusFilter } from "@/lib/store/slices/blogsSlice";

export const metadata: Metadata = { title: "Blog yazıları" };

export default async function BlogsPage({ searchParams }: PageProps<"/dashboard/blogs">) {
  const { status } = await searchParams;
  const initialStatus: BlogStatusFilter = status === "published" || status === "draft" ? status : "";
  return <BlogsView initialStatus={initialStatus} />;
}
