import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import PageHero from "@/components/sections/PageHero";
import CollectionsGrid from "@/components/sections/CollectionsGrid";
import Gallery from "@/components/sections/Gallery";
import CtaBanner from "@/components/sections/CtaBanner";
import Container from "@/components/ui/Container";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/collections",
    title: t.pages.collections.metaTitle,
    description: t.pages.collections.metaDescription,
    image: "/images/heroes/collections.jpg",
  });
}

export default async function CollectionsPage() {
  const t = await getDictionary();
  const p = t.pages.collections;

  return (
    <>
      <PageSchema
        path="/collections"
        title={t.pages.collections.metaTitle}
        description={t.pages.collections.metaDescription}
        type="CollectionPage"
        image={"/images/heroes/collections.jpg"}
        crumbs={[{ name: t.nav.collections, path: "/collections" }]}
      />
      <PageHero title={p.title} text={p.text} image="/images/emolos-colection.jpeg" imagePosition="50% 38%" />

      <div className="border-b border-line">
        <Container>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 py-8 text-sm text-muted">
            {t.productGroups.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </Container>
      </div>

      <CollectionsGrid showHeading={false} />
      <Gallery />
      <CtaBanner title={p.ctaTitle} text={p.ctaText} />
    </>
  );
}
