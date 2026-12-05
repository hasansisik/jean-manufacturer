import Image from "next/image";
import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

export default async function AboutIntro() {
  const t = await getDictionary();

  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/5] overflow-hidden bg-stone">
          <Image
            src="/images/about-emolos.jpg"
            alt={t.gallery.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="mb-4 text-sm font-medium text-muted">{t.aboutIntro.label}</p>
          <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">{t.aboutIntro.title}</h2>
          <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">{t.company.description}</p>
          <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{t.aboutIntro.text}</p>

          <ul className="mt-10 grid grid-cols-2 border-t border-line">
            {t.productGroups.slice(0, 6).map((p) => (
              <li key={p} className="border-b border-line py-4 text-sm">
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button href="/about" variant="secondary">
              {t.common.moreAboutUs}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
