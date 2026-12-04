import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import Services from "@/components/sections/Services";
import ProcessSteps from "@/components/sections/ProcessSteps";
import Faq from "@/components/sections/Faq";
import CtaBanner from "@/components/sections/CtaBanner";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Private Label Jeans Manufacturing",
  description:
    "Private label jeans manufacturer in Turkey: your labels, trims, washes and packaging — produced in our Istanbul denim factory.",
};

const customisation = [
  "Woven labels, leather and jacron patches",
  "Branded buttons, rivets and zip pullers",
  "Back-pocket embroidery and prints",
  "Custom fits from your tech pack or sample",
  "Wash development to your standard",
  "Hang tags, polybags and export cartons",
];

export default function PrivateLabelPage() {
  return (
    <>
      <PageHero
        title="Private label jeans"
        text="Bring your design — we handle pattern, production, washing and packing under your brand."
        image="/images/gallery/6.jpeg"
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-square overflow-hidden bg-stone">
            <Image
              src="/images/gallery/5.jpeg"
              alt="Light wash private label jeans"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="mb-4 text-sm font-medium text-muted">Your label or ours</p>
            <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">
              Every detail carries your name
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
              From the first fit sample to the final carton, your jeans are made to your specification and finished
              with your branding.
            </p>
            <ul className="mt-10 border-t border-ink">
              {customisation.map((c) => (
                <li key={c} className="border-b border-line py-4">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Services title="What's included" />
      <ProcessSteps />
      <Faq />
      <CtaBanner title="Send us your tech pack" />
    </>
  );
}
