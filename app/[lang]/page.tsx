import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import HeroVideo from "@/components/sections/HeroVideo";
import AboutIntro from "@/components/sections/AboutIntro";
import Services from "@/components/sections/Services";
import CollectionsGrid from "@/components/sections/CollectionsGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";
import WhyUs from "@/components/sections/WhyUs";
import Gallery from "@/components/sections/Gallery";
import LatestPosts from "@/components/blog/LatestPosts";
import Faq from "@/components/sections/Faq";
import CtaBanner from "@/components/sections/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/",
    title: t.meta.title,
    description: t.meta.description,
    keywords: [...t.productGroups, t.company.tagline],
  });
}

export default async function HomePage() {
  const t = await getDictionary();

  return (
    <>
      {/* The FAQ section is visible on this page → FAQPage rich result */}
      <PageSchema path="/" title={t.meta.title} description={t.meta.description} faqs={t.faq.items} />
      <HeroVideo />
      <AboutIntro />
      <Services />
      <CollectionsGrid limit={4} />
      <ProcessSteps />
      <WhyUs />
      <Gallery limit={8} />
      <LatestPosts />
      <Faq />
      <CtaBanner />
    </>
  );
}
