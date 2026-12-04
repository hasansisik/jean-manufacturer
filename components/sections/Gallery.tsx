import Image from "next/image";
import { gallery } from "@/data/site";
import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default async function Gallery({ limit }: { limit?: number }) {
  const t = await getDictionary();
  const items = limit ? gallery.slice(0, limit) : gallery;

  return (
    <Section>
      <SectionHeading label={t.gallery.label} title={t.gallery.title} text={t.gallery.text} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
        {items.map((src, i) => (
          <div key={src} className="relative aspect-[3/4] overflow-hidden bg-stone">
            <Image
              src={src}
              alt={`${t.gallery.alt} ${i + 1}`}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
