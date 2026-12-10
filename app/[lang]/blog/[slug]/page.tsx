import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { localizeHref } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { fetchSlugs, formatDate, getCategory, getPost, getPosts } from "@/lib/blog";
import { extractFaq, htmlToText, prepareArticle } from "@/lib/blog-html";
import { absoluteUrl, blogPostingSchema, breadcrumbSchema, faqSchema, graph, pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import LocalLink from "@/components/ui/LocalLink";
import ArticleBody from "@/components/blog/ArticleBody";
import AiSummary from "@/components/blog/AiSummary";
import { TableOfContents, TableOfContentsCollapsible } from "@/components/blog/TableOfContents";
import PostGrid from "@/components/blog/PostGrid";
import JsonLd from "@/components/seo/JsonLd";
import CtaBanner from "@/components/sections/CtaBanner";
import PageHeroSkeleton from "@/components/sections/PageHeroSkeleton";

type Props = PageProps<"/[lang]/blog/[slug]">;

export async function generateStaticParams() {
  const slugs = await fetchSlugs();
  // Cache Components needs at least one param; unknown slugs render on demand.
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [post, locale] = await Promise.all([getPost(slug), getLocale()]);
  if (!post) return { robots: { index: false } };
  return pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.metaTitle,
    description: post.metaDescription,
    image: post.coverImage,
    imageAlt: post.title,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

/** URL data is read inside Suspense so every link to this route shares one instant App Shell. */
export default function BlogPostPage({ params }: Props) {
  return (
    <>
      <Suspense fallback={<PageHeroSkeleton />}>
        <PostContent params={params} />
      </Suspense>
      <CtaBanner />
    </>
  );
}

async function PostContent({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const [t, locale, date, sameCategory, category] = await Promise.all([
    getDictionary(),
    getLocale(),
    formatDate(post.publishedAt),
    getPosts(post.category),
    getCategory(post.category),
  ]);
  const related = sameCategory.filter((p) => p.slug !== post.slug);
  const fill = (await getPosts()).filter((p) => p.slug !== post.slug && p.category !== post.category);
  const relatedPosts = [...related, ...fill].slice(0, 3);

  const { html, headings } = prepareArticle(post.content ?? "");
  const faq = extractFaq(html);
  const path = `/blog/${post.slug}`;
  const articleUrl = absoluteUrl(localizeHref(path, locale));

  return (
    <>
      <JsonLd
        data={graph(
          blogPostingSchema({
            locale,
            slug: post.slug,
            title: post.title,
            description: post.metaDescription,
            image: post.coverImage,
            publishedAt: post.publishedAt,
            updatedAt: post.updatedAt,
            wordCount: htmlToText(html).split(" ").length,
            section: category?.name,
            headings: headings.filter((h) => h.level === 2).map((h) => h.text),
          }),
          breadcrumbSchema(locale, [
            { name: t.nav.home, path: "/" },
            { name: t.blog.title, path: "/blog" },
            ...(category ? [{ name: category.name, path: `/blog/category/${category.slug}` }] : []),
            { name: post.title, path },
          ]),
          ...(faq.length ? [faqSchema(faq)] : []),
        )}
      />

      <article>
        <header className="bg-ink pb-16 pt-40 text-white md:pb-20 md:pt-48">
          <Container>
            <div className="max-w-3xl">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-white/60">
                <LocalLink href="/blog" className="hover:text-white">
                  {t.blog.title}
                </LocalLink>
                {category && (
                  <>
                    <span aria-hidden>/</span>
                    <LocalLink href={`/blog/category/${category.slug}`} className="hover:text-white">
                      {category.name}
                    </LocalLink>
                  </>
                )}
              </nav>
              <h1 className="mt-6 text-4xl font-medium leading-[1.1] tracking-tight md:text-5xl">{post.title}</h1>
              <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-sm text-white/60">
                <time dateTime={post.publishedAt}>{date}</time>
                <span aria-hidden>·</span>
                <span>
                  {post.readingMinutes} {t.blog.readingTime}
                </span>
              </p>
            </div>
          </Container>
        </header>

        <Section>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
            <div className="min-w-0 max-w-3xl">
              <div className="relative mb-10 aspect-[4/3] overflow-hidden bg-stone">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 768px, 100vw"
                  className="object-cover"
                />
              </div>

              <AiSummary
                slug={post.slug}
                url={articleUrl}
                excerpt={post.excerpt}
                initialCount={post.summaryCount ?? 0}
                t={{
                  inShort: t.blog.inShort,
                  summaryTitle: t.blog.summaryTitle,
                  summaryText: t.blog.summaryText,
                  summaryPrompt: t.blog.summaryPrompt,
                  summaryCount: t.blog.summaryCount,
                }}
              />

              <div className="mt-10 lg:hidden">
                <TableOfContentsCollapsible headings={headings} label={t.blog.toc} />
              </div>

              <div className="mt-12">
                <ArticleBody html={html} />
              </div>

              <div className="mt-16 border-t border-line pt-8">
                <LocalLink href="/blog" className="text-sm underline-offset-4 hover:underline">
                  ← {t.blog.backToBlog}
                </LocalLink>
              </div>
            </div>

            <div className="hidden lg:block">
              <TableOfContents headings={headings} label={t.blog.toc} />
            </div>
          </div>
        </Section>
      </article>

      {relatedPosts.length > 0 && (
        <Section tone="stone">
          <SectionHeading title={t.blog.relatedTitle} />
          <PostGrid posts={relatedPosts} />
        </Section>
      )}
    </>
  );
}
