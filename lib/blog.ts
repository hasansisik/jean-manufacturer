import { cacheLife, cacheTag } from "next/cache";
import { localeTags, type Locale } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { API_URL, ApiError, apiFetch } from "@/lib/api";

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
  summaryCount: number;
  updatedAt?: string;
  locale: string;
  title: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  content?: string; // HTML from the rich text editor — only on the detail endpoint
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
};

/*
 * Cached readers. They THROW when the API is unreachable: thrown errors are
 * not stored by `use cache`, so the next request retries instead of serving a
 * cached empty result for hours. Only real answers (incl. a 404 → null) are cached.
 */

async function cachedPosts(locale: Locale, category?: string): Promise<Post[]> {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  const q = new URLSearchParams({ locale, ...(category ? { category } : {}) });
  return (await apiFetch<{ blogs: Post[] }>(`/blogs?${q}`)).blogs;
}

async function cachedPost(locale: Locale, slug: string): Promise<Post | null> {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  try {
    return (await apiFetch<{ blog: Post }>(`/blogs/slug/${encodeURIComponent(slug)}?locale=${locale}`)).blog;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null; // genuinely missing → cache it
    throw error;
  }
}

async function cachedCategories(locale: Locale): Promise<Category[]> {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  return (await apiFetch<{ categories: Category[] }>(`/categories?locale=${locale}`)).categories;
}

async function cachedSlugs(): Promise<string[]> {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  return (await apiFetch<{ slugs: string[] }>("/blogs/slugs")).slugs;
}

async function cachedCategorySlugs(): Promise<string[]> {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  return (await apiFetch<{ categories: Category[] }>("/categories")).categories.map((c) => c.slug);
}

/** Keeps the site rendering when the API is down, with a hint on how to fix it. */
async function orFallback<T>(read: () => Promise<T>, fallback: T, what: string): Promise<T> {
  try {
    return await read();
  } catch (error) {
    console.warn(
      `[blog] ${what} alınamadı (${(error as Error).message}). API çalışıyor mu? ` +
        `API_URL=${API_URL} — jean-manufacturer-server klasöründe "npm run dev" çalıştırın.`,
    );
    return fallback;
  }
}

/** Slugs for generateStaticParams. */
export const fetchSlugs = () => orFallback(cachedSlugs, [], "Blog slug'ları");
export const fetchCategorySlugs = () => orFallback(cachedCategorySlugs, [], "Kategori slug'ları");

export async function getPosts(category?: string): Promise<Post[]> {
  const locale = await getLocale();
  return orFallback(() => cachedPosts(locale, category), [], "Blog listesi");
}

export async function getPost(slug: string): Promise<Post | null> {
  const locale = await getLocale();
  return orFallback(() => cachedPost(locale, slug), null, "Blog yazısı");
}

export async function getCategories(): Promise<Category[]> {
  const locale = await getLocale();
  return orFallback(() => cachedCategories(locale), [], "Kategoriler");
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

/** Locale-explicit readers for metadata routes (sitemap, llms.txt) that run outside [lang]. */
export const fetchPostsIn = (locale: Locale) => orFallback(() => cachedPosts(locale), [], "Blog listesi");
export const fetchCategoriesIn = (locale: Locale) => orFallback(() => cachedCategories(locale), [], "Kategoriler");
