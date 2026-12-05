import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/server";
import { getPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import PageHero from "@/components/sections/PageHero";
import CategoryNav from "@/components/blog/CategoryNav";
import PostGrid from "@/components/blog/PostGrid";
import CtaBanner from "@/components/sections/CtaBanner";
import Section from "@/components/ui/Section";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/blog",
    title: t.blog.metaTitle,
    description: t.blog.metaDescription,
    image: "/images/heroes/blog.jpg",
  });
}

export default async function BlogPage() {
  const [t, posts] = await Promise.all([getDictionary(), getPosts()]);

  return (
    <>
      <PageSchema
        path="/blog"
        title={t.blog.metaTitle}
        description={t.blog.metaDescription}
        type="CollectionPage"
        image={"/images/heroes/blog.jpg"}
        crumbs={[{ name: t.nav.blog, path: "/blog" }]}
        items={posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` }))}
      />
      <PageHero title={t.blog.title} text={t.blog.text} image="/images/heroes/blog.jpg" />
      <CategoryNav />
      <Section>
        <PostGrid posts={posts} />
      </Section>
      <CtaBanner />
    </>
  );
}
