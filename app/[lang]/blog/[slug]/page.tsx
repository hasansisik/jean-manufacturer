import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/server";
import { formatDate, getPost, getPosts, postMeta } from "@/lib/blog";
import { alternates } from "@/lib/seo";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import LocalLink from "@/components/ui/LocalLink";
import PostBody from "@/components/blog/PostBody";
import PostGrid from "@/components/blog/PostGrid";
import CtaBanner from "@/components/sections/CtaBanner";

export async function generateStaticParams() {
  return postMeta.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [post, locale] = await Promise.all([getPost(slug), getLocale()]);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: alternates(`/blog/${slug}`, locale),
    openGraph: {
      type: "article",
      publishedTime: post.date,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const [t, date, sameCategory] = await Promise.all([
    getDictionary(),
    formatDate(post.date),
    getPosts(post.category),
  ]);
  const related = sameCategory.filter((p) => p.slug !== post.slug);
  const fill = (await getPosts()).filter((p) => p.slug !== post.slug && p.category !== post.category);
  const relatedPosts = [...related, ...fill].slice(0, 3);

  return (
    <>
      <article>
        <header className="bg-ink pb-16 pt-40 text-white md:pb-20 md:pt-48">
          <Container>
            <div className="mx-auto max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
                <LocalLink href={`/blog/category/${post.category}`} className="hover:text-white">
                  {t.blog.categories[post.category].name}
                </LocalLink>
                <span aria-hidden>·</span>
                <time dateTime={post.date}>{date}</time>
                <span aria-hidden>·</span>
                <span>
                  {post.readingMinutes} {t.blog.readingTime}
                </span>
              </div>
              <h1 className="mt-6 text-4xl font-medium leading-[1.1] tracking-tight md:text-5xl">{post.title}</h1>
              <p className="mt-6 text-base leading-relaxed text-white/75 md:text-lg">{post.excerpt}</p>
            </div>
          </Container>
        </header>

        <Section>
          <div className="mx-auto max-w-3xl">
            <div className="relative mb-12 aspect-[4/3] overflow-hidden bg-stone md:mb-16">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            </div>
            <PostBody blocks={post.body} />
            <div className="mt-16 border-t border-line pt-8">
              <LocalLink href="/blog" className="text-sm underline-offset-4 hover:underline">
                ← {t.blog.backToBlog}
              </LocalLink>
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

      <CtaBanner />
    </>
  );
}
