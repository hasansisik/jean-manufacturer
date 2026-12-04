import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/server";
import { alternates } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import CollectionsGrid from "@/components/sections/CollectionsGrid";
import Gallery from "@/components/sections/Gallery";
import CtaBanner from "@/components/sections/CtaBanner";
import Container from "@/components/ui/Container";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return {
    title: t.pages.collections.metaTitle,
    description: t.pages.collections.metaDescription,
    alternates: alternates("/collections", locale),
  };
}

export default async function CollectionsPage() {
  const t = await getDictionary();
  const p = t.pages.collections;

  return (
    <>
      <PageHero title={p.title} text={p.text} image="/images/gallery/12.jpeg" />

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
