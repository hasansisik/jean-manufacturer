import type { Metadata } from "next";
import Image from "next/image";
import { companyPhotos } from "@/data/site";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import PageHero from "@/components/sections/PageHero";
import StatsBar from "@/components/sections/StatsBar";
import MissionVision from "@/components/sections/MissionVision";
import WhyUs from "@/components/sections/WhyUs";
import CtaBanner from "@/components/sections/CtaBanner";
import Section from "@/components/ui/Section";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/about",
    title: t.pages.about.metaTitle,
    description: t.pages.about.metaDescription,
    image: "/images/iec/building.jpg",
  });
}

export default async function AboutPage() {
  const t = await getDictionary();
  const p = t.pages.about;

  return (
    <>
      <PageSchema
        path="/about"
        title={t.pages.about.metaTitle}
        description={t.pages.about.metaDescription}
        type="AboutPage"
        image={"/images/iec/building.jpg"}
        crumbs={[{ name: t.nav.about, path: "/about" }]}
      />
      <PageHero
        title={p.title}
        text={t.company.motto}
        image="/images/iec/showroom.jpg"
        video={{ src: "/videos/about.mp4", pauseLabel: t.common.pauseVideo, playLabel: t.common.playVideo }}
      />
      <StatsBar />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-4 text-sm font-medium text-muted">{p.storyLabel}</p>
            <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">{p.storyTitle}</h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted md:text-lg">
              {p.paragraphs.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {companyPhotos.map((src, i) => (
              <div
                key={src}
                className={`relative overflow-hidden bg-stone ${i === 0 ? "col-span-2 aspect-[4/3]" : "aspect-square"}`}
              >
                <Image
                  src={src}
                  alt={p.photoAlts[i]}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <MissionVision />
      <WhyUs />
      <CtaBanner />
    </>
  );
}
