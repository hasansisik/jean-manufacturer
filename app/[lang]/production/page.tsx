import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import PageHero from "@/components/sections/PageHero";
import StatsBar from "@/components/sections/StatsBar";
import ProductionUnits from "@/components/sections/ProductionUnits";
import FactoryFacts from "@/components/sections/FactoryFacts";
import ProcessSteps from "@/components/sections/ProcessSteps";
import CtaBanner from "@/components/sections/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/production",
    title: t.pages.production.metaTitle,
    description: t.pages.production.metaDescription,
    image: "/images/heroes/production.jpg",
  });
}

export default async function ProductionPage() {
  const t = await getDictionary();

  return (
    <>
      <PageSchema
        path="/production"
        title={t.pages.production.metaTitle}
        description={t.pages.production.metaDescription}
        image={"/images/heroes/production.jpg"}
        crumbs={[{ name: t.nav.production, path: "/production" }]}
      />
      <PageHero title={t.pages.production.title} text={t.pages.production.text} image="/images/heroes/production.jpg" />
      <StatsBar />
      <ProductionUnits />
      <FactoryFacts />
      <ProcessSteps />
      <CtaBanner />
    </>
  );
}
