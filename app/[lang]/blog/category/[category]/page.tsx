import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/server";
import { fetchCategorySlugs, getCategory, getPosts } from "@/lib/blog";
import { alternates } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import CategoryNav from "@/components/blog/CategoryNav";
import PostGrid from "@/components/blog/PostGrid";
import CtaBanner from "@/components/sections/CtaBanner";
import Section from "@/components/ui/Section";

export async function generateStaticParams() {
  const slugs = await fetchCategorySlugs();
  // Cache Components needs at least one param; new categories render on demand.
  return slugs.length ? slugs.map((category) => ({ category })) : [{ category: "__placeholder__" }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/category/[category]">): Promise<Metadata> {
  const { category: slug } = await params;
  const [t, locale, category] = await Promise.all([getDictionary(), getLocale(), getCategory(slug)]);
  if (!category) return {};
  return {
    title: `${category.name} — ${t.blog.title}`,
    description: category.description,
    alternates: alternates(`/blog/category/${slug}`, locale),
  };
}

export default async function BlogCategoryPage({ params }: PageProps<"/[lang]/blog/category/[category]">) {
  const { category: slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const [t, posts] = await Promise.all([getDictionary(), getPosts(slug)]);

  return (
    <>
      <PageHero title={category.name} text={category.description} image="/images/gallery/1.jpeg" />
      <CategoryNav active={slug} />
      <Section>
        {posts.length > 0 ? <PostGrid posts={posts} /> : <p className="text-muted">{t.blog.emptyCategory}</p>}
      </Section>
      <CtaBanner />
    </>
  );
}
