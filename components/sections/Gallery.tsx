import Image from "next/image";
import { gallery } from "@/data/site";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Gallery({ limit }: { limit?: number }) {
  const items = limit ? gallery.slice(0, limit) : gallery;

  return (
    <Section>
      <SectionHeading
        label="Lookbook"
        title="Recently produced"
        text="A selection of jeans from our Istanbul production lines."
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
        {items.map((g) => (
          <div key={g.src} className="relative aspect-[3/4] overflow-hidden bg-stone">
            <Image
              src={g.src}
              alt={g.alt}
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
