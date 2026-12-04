import { cacheLife, cacheTag } from "next/cache";
import { localeTags, type Locale } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { apiFetch } from "@/lib/api";

/*
 * Blog posts and categories are stored in MongoDB and managed from /dashboard.
 * Reads are cached and tagged; the dashboard calls updateTag(BLOG_TAG) after
 * every change so the public site updates immediately. If the API is
 * unreachable the site keeps rendering with empty lists instead of failing.
 */

export const BLOG_TAG = "blogs";

/** Post for one locale (the API falls back to English when a translation is missing). */
export type Post = {
  id: string;
  slug: string;
  category: string;
  coverImage: string;
  publishedAt: string;
  readingMinutes: number;
  locale: string;
  title: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  content?: string; // Markdown — only on the detail endpoint
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
};

async function fetchPosts(locale: Locale, category?: string): Promise<Post[]> {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  try {
    const q = new URLSearchParams({ locale, ...(category ? { category } : {}) });
    return (await apiFetch<{ blogs: Post[] }>(`/blogs?${q}`)).blogs;
  } catch (error) {
    console.error("Blog listesi alınamadı:", (error as Error).message);
    return [];
  }
}

async function fetchPost(locale: Locale, slug: string): Promise<Post | null> {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  try {
    return (await apiFetch<{ blog: Post }>(`/blogs/slug/${encodeURIComponent(slug)}?locale=${locale}`)).blog;
  } catch {
    return null;
  }
}

async function fetchCategories(locale: Locale): Promise<Category[]> {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  try {
    return (await apiFetch<{ categories: Category[] }>(`/categories?locale=${locale}`)).categories;
  } catch (error) {
    console.error("Kategoriler alınamadı:", (error as Error).message);
    return [];
  }
}

/** Slugs for generateStaticParams. */
export async function fetchSlugs(): Promise<string[]> {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  try {
    return (await apiFetch<{ slugs: string[] }>("/blogs/slugs")).slugs;
  } catch {
    return [];
  }
}

export async function fetchCategorySlugs(): Promise<string[]> {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  try {
    return (await apiFetch<{ categories: Category[] }>("/categories")).categories.map((c) => c.slug);
  } catch {
    return [];
  }
}

export async function getPosts(category?: string): Promise<Post[]> {
  return fetchPosts(await getLocale(), category);
}

export async function getPost(slug: string): Promise<Post | null> {
  return fetchPost(await getLocale(), slug);
}

export async function getCategories(): Promise<Category[]> {
  return fetchCategories(await getLocale());
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  return (await getCategories()).find((c) => c.slug === slug);
}

export async function formatDate(iso: string) {
  const locale = await getLocale();
  return new Intl.DateTimeFormat(localeTags[locale], { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );
}
