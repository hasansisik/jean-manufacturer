import type { Metadata } from "next";
import Image from "next/image";
import { aboutParagraphs, company, companyPhotos } from "@/data/site";
import PageHero from "@/components/sections/PageHero";
import StatsBar from "@/components/sections/StatsBar";
import MissionVision from "@/components/sections/MissionVision";
import WhyUs from "@/components/sections/WhyUs";
import CtaBanner from "@/components/sections/CtaBanner";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "About Us",
  description: "EIC — over 30 years of denim craftsmanship in Istanbul, Turkey.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About us" text={company.motto} image="/images/company/2.jpg" />
      <StatsBar />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-4 text-sm font-medium text-muted">Our story</p>
            <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">Three decades of denim</h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted md:text-lg">
              {aboutParagraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {companyPhotos.map((p, i) => (
              <div
                key={p.src}
                className={`relative overflow-hidden bg-stone ${i === 0 ? "col-span-2 aspect-[4/3]" : "aspect-square"}`}
              >
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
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
