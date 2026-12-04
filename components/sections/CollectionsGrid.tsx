import Image from "next/image";
import { collectionImages } from "@/data/site";
import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

type Props = {
  limit?: number;
  showHeading?: boolean;
};

export default async function CollectionsGrid({ limit, showHeading = true }: Props) {
  const t = await getDictionary();
  const items = limit ? collectionImages.slice(0, limit) : collectionImages;

  return (
    <Section tone="stone">
      {showHeading && (
        <SectionHeading
          label={t.collections.label}
          title={t.collections.title}
          text={t.collections.text}
          action={
            <Button href="/collections" variant="secondary">
              {t.common.allCollections}
            </Button>
          }
        />
      )}

      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ key, image }) => {
          const c = t.collections.items[key];
          return (
            <article key={key} id={key} className="group scroll-mt-24">
              <div className="relative aspect-[3/4] overflow-hidden bg-white">
                <Image
                  src={image}
                  alt={c.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-5 text-lg font-medium">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
              <p className="mt-3 text-xs text-muted">{c.specs.join(" · ")}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
