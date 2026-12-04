import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/server";
import { blogCategories, getPosts, isBlogCategory } from "@/lib/blog";
import { alternates } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import CategoryNav from "@/components/blog/CategoryNav";
import PostGrid from "@/components/blog/PostGrid";
import CtaBanner from "@/components/sections/CtaBanner";
import Section from "@/components/ui/Section";

export async function generateStaticParams() {
  return blogCategories.map((category) => ({ category }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/category/[category]">): Promise<Metadata> {
  const { category } = await params;
  if (!isBlogCategory(category)) return {};
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const c = t.blog.categories[category];
  return {
    title: `${c.name} — ${t.blog.title}`,
    description: c.description,
    alternates: alternates(`/blog/category/${category}`, locale),
  };
}

export default async function BlogCategoryPage({ params }: PageProps<"/[lang]/blog/category/[category]">) {
  const { category } = await params;
  if (!isBlogCategory(category)) notFound();

  const [t, posts] = await Promise.all([getDictionary(), getPosts(category)]);
  const c = t.blog.categories[category];

  return (
    <>
      <PageHero title={c.name} text={c.description} image="/images/gallery/1.jpeg" />
      <CategoryNav active={category} />
      <Section>
        {posts.length > 0 ? <PostGrid posts={posts} /> : <p className="text-muted">{t.blog.emptyCategory}</p>}
      </Section>
      <CtaBanner />
    </>
  );
}
