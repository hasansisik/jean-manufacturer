import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/server";
import { alternates } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import StatsBar from "@/components/sections/StatsBar";
import ProductionUnits from "@/components/sections/ProductionUnits";
import FactoryFacts from "@/components/sections/FactoryFacts";
import ProcessSteps from "@/components/sections/ProcessSteps";
import CtaBanner from "@/components/sections/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return {
    title: t.pages.production.metaTitle,
    description: t.pages.production.metaDescription,
    alternates: alternates("/production", locale),
  };
}

export default async function ProductionPage() {
  const t = await getDictionary();

  return (
    <>
      <PageHero title={t.pages.production.title} text={t.pages.production.text} image="/images/company/3.jpg" />
      <StatsBar />
      <ProductionUnits />
      <FactoryFacts />
      <ProcessSteps />
      <CtaBanner />
    </>
  );
}
