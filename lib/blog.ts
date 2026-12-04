import { posts, blogCategories, type BlogCategory, type PostMeta } from "@/content/blog/meta";
import type { PostContent } from "@/content/blog/en";
import { localeTags } from "@/i18n/config";
import { getBlogContent, getLocale } from "@/i18n/server";

export type Post = PostMeta & PostContent;

export const isBlogCategory = (value: string): value is BlogCategory =>
  (blogCategories as readonly string[]).includes(value);

/** All posts for the current locale, newest first. */
export async function getPosts(category?: BlogCategory): Promise<Post[]> {
  const content = await getBlogContent();
  return posts
    .filter((p) => !category || p.category === category)
    .map((p) => ({ ...p, ...content[p.slug] }));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  const meta = posts.find((p) => p.slug === slug);
  if (!meta) return undefined;
  const content = await getBlogContent();
  return { ...meta, ...content[slug] };
}

export async function formatDate(iso: string) {
  const locale = await getLocale();
  return new Intl.DateTimeFormat(localeTags[locale], { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );
}

export { blogCategories, posts as postMeta };
