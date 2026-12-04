import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/server";
import { getPosts } from "@/lib/blog";
import { alternates } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import CategoryNav from "@/components/blog/CategoryNav";
import PostGrid from "@/components/blog/PostGrid";
import CtaBanner from "@/components/sections/CtaBanner";
import Section from "@/components/ui/Section";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return {
    title: t.blog.metaTitle,
    description: t.blog.metaDescription,
    alternates: alternates("/blog", locale),
  };
}

export default async function BlogPage() {
  const [t, posts] = await Promise.all([getDictionary(), getPosts()]);

  return (
    <>
      <PageHero title={t.blog.title} text={t.blog.text} image="/images/gallery/1.jpeg" />
      <CategoryNav />
      <Section>
        <PostGrid posts={posts} />
      </Section>
      <CtaBanner />
    </>
  );
}
