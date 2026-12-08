import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import PageHero from "@/components/sections/PageHero";
import Services from "@/components/sections/Services";
import ProcessSteps from "@/components/sections/ProcessSteps";
import Faq from "@/components/sections/Faq";
import CtaBanner from "@/components/sections/CtaBanner";
import Section from "@/components/ui/Section";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/private-label",
    title: t.pages.privateLabel.metaTitle,
    description: t.pages.privateLabel.metaDescription,
    image: "/images/heroes/private-label.jpg",
  });
}

export default async function PrivateLabelPage() {
  const t = await getDictionary();
  const p = t.pages.privateLabel;

  return (
    <>
      <PageSchema
        path="/private-label"
        title={t.pages.privateLabel.metaTitle}
        description={t.pages.privateLabel.metaDescription}
        image={"/images/heroes/private-label.jpg"}
        crumbs={[{ name: t.nav.privateLabel, path: "/private-label" }]}
        faqs={t.faq.items}
      />
      <PageHero title={p.title} text={p.text} image="/images/heroes/private-label.jpg" />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden bg-stone">
            <Image
              src="/images/iec/folded-jeans.jpg"
              alt={p.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[50%_42%]"
            />
          </div>
          <div>
            <p className="mb-4 text-sm font-medium text-muted">{p.label}</p>
            <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">{p.sectionTitle}</h2>
            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">{p.sectionText}</p>
            <ul className="mt-10 border-t border-ink">
              {p.customisation.map((c) => (
                <li key={c} className="border-b border-line py-4">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Services title={p.servicesTitle} />
      <ProcessSteps />
      <Faq />
      <CtaBanner title={p.ctaTitle} />
    </>
  );
}
