import type { Metadata } from "next";
import { productGroups } from "@/data/site";
import PageHero from "@/components/sections/PageHero";
import CollectionsGrid from "@/components/sections/CollectionsGrid";
import Gallery from "@/components/sections/Gallery";
import CtaBanner from "@/components/sections/CtaBanner";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Skinny, ripped, vintage, black and light-wash jeans, plus denim shirts, skirts, jackets and shorts — manufactured to order in Turkey.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        title="Collections"
        text="All kinds of denim — men's, women's and children's — produced to your order. We also keep jeans in stock."
        image="/images/gallery/12.jpeg"
      />

      <div className="border-b border-line">
        <Container>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 py-8 text-sm text-muted">
            {productGroups.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Container>
      </div>

      <CollectionsGrid showHeading={false} />
      <Gallery />
      <CtaBanner
        title="Don't see your style?"
        text="Send us a photo or sample — our pattern unit can develop any denim design."
      />
    </>
  );
}
