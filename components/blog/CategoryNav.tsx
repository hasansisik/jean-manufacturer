import { getCategories } from "@/lib/blog";
import { getDictionary } from "@/i18n/server";
import Container from "@/components/ui/Container";
import LocalLink from "@/components/ui/LocalLink";

/** Horizontal category filter shown under the blog hero. Categories come from the database. */
export default async function CategoryNav({ active }: { active?: string }) {
  const [t, categories] = await Promise.all([getDictionary(), getCategories()]);
  const items = [
    { href: "/blog", label: t.blog.allPosts, current: !active },
    ...categories.map((c) => ({ href: `/blog/category/${c.slug}`, label: c.name, current: active === c.slug })),
  ];

  return (
    <div className="border-b border-line">
      <Container>
        <nav aria-label={t.blog.categoriesLabel} className="-mb-px flex gap-8 overflow-x-auto">
          {items.map((item) => (
            <LocalLink
              key={item.href}
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className={`shrink-0 border-b py-6 text-sm transition-colors ${
                item.current ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </LocalLink>
          ))}
        </nav>
      </Container>
    </div>
  );
}
