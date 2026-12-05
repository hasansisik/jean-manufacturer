import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/server";
import { fetchCategorySlugs, getCategory, getPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import PageHero from "@/components/sections/PageHero";
import PageHeroSkeleton from "@/components/sections/PageHeroSkeleton";
import CategoryNav from "@/components/blog/CategoryNav";
import PostGrid from "@/components/blog/PostGrid";
import CtaBanner from "@/components/sections/CtaBanner";
import Section from "@/components/ui/Section";

type Props = PageProps<"/[lang]/blog/category/[category]">;

export async function generateStaticParams() {
  const slugs = await fetchCategorySlugs();
  // Cache Components needs at least one param; new categories render on demand.
  return slugs.length ? slugs.map((category) => ({ category })) : [{ category: "__placeholder__" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const [t, locale, category] = await Promise.all([getDictionary(), getLocale(), getCategory(slug)]);
  if (!category) return {};
  return pageMetadata({
    locale,
    path: `/blog/category/${slug}`,
    title: `${category.name} — ${t.blog.title}`,
    description: category.description || t.blog.metaDescription,
  });
}

/** URL data is read inside Suspense so every link to this route shares one instant App Shell. */
export default function BlogCategoryPage({ params }: Props) {
  return (
    <>
      <Suspense fallback={<PageHeroSkeleton />}>
        <CategoryContent params={params} />
      </Suspense>
      <CtaBanner />
    </>
  );
}

async function CategoryContent({ params }: Pick<Props, "params">) {
  const { category: slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const [t, posts] = await Promise.all([getDictionary(), getPosts(slug)]);

  const path = `/blog/category/${slug}`;

  return (
    <>
      <PageSchema
        path={path}
        title={`${category.name} — ${t.blog.title}`}
        description={category.description || t.blog.metaDescription}
        type="CollectionPage"
        crumbs={[
          { name: t.nav.blog, path: "/blog" },
          { name: category.name, path },
        ]}
        items={posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` }))}
      />
      <PageHero title={category.name} text={category.description} image="/images/heroes/blog.jpg" />
      <CategoryNav active={slug} />
      <Section>
        {posts.length > 0 ? <PostGrid posts={posts} /> : <p className="text-muted">{t.blog.emptyCategory}</p>}
      </Section>
    </>
  );
}
