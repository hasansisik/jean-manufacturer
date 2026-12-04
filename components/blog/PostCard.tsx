import Image from "next/image";
import type { Post } from "@/lib/blog";
import { formatDate } from "@/lib/blog";
import { getDictionary } from "@/i18n/server";
import LocalLink from "@/components/ui/LocalLink";

export default async function PostCard({ post }: { post: Post }) {
  const [t, date] = await Promise.all([getDictionary(), formatDate(post.date)]);

  return (
    <article className="group">
      <LocalLink href={`/blog/${post.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-stone">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </LocalLink>
      <div className="mt-5 flex items-center gap-3 text-sm text-muted">
        <LocalLink href={`/blog/category/${post.category}`} className="hover:text-ink">
          {t.blog.categories[post.category].name}
        </LocalLink>
        <span aria-hidden>·</span>
        <time dateTime={post.date}>{date}</time>
      </div>
      <h3 className="mt-3 text-lg font-medium leading-snug">
        <LocalLink href={`/blog/${post.slug}`} className="underline-offset-4 hover:underline">
          {post.title}
        </LocalLink>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
    </article>
  );
}
