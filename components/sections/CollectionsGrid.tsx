import Image from "next/image";
import { collections } from "@/data/site";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

type Props = {
  limit?: number;
  showHeading?: boolean;
};

export default function CollectionsGrid({ limit, showHeading = true }: Props) {
  const items = limit ? collections.slice(0, limit) : collections;

  return (
    <Section tone="stone">
      {showHeading && (
        <SectionHeading
          label="Collections"
          title="Fits and washes we produce"
          text="Mix different fits and washes in a single order. Every style can be adapted to your brand."
          action={
            <Button href="/collections" variant="secondary">
              All collections
            </Button>
          }
        />
      )}

      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((c) => (
          <article key={c.slug} id={c.slug} className="group scroll-mt-24">
            <div className="relative aspect-[3/4] overflow-hidden bg-white">
              <Image
                src={c.image}
                alt={`${c.title} — private label jeans`}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <h3 className="mt-5 text-lg font-medium">{c.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
            <p className="mt-3 text-xs text-muted">{c.specs.join(" · ")}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
