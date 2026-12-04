import Image from "next/image";
import { company, productGroups } from "@/data/site";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

export default function AboutIntro() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/5] overflow-hidden bg-stone">
          <Image
            src="/images/gallery/8.jpeg"
            alt="Distressed private label jeans produced by EIC"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="mb-4 text-sm font-medium text-muted">About us</p>
          <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">
            We want to manufacture for you.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">{company.description}</p>
          <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
            Pattern & sampling, cutting, embroidery, sewing, washing and packing are all done in our own plant — one
            partner from first sketch to final carton.
          </p>

          <ul className="mt-10 grid grid-cols-2 border-t border-line">
            {productGroups.slice(0, 6).map((p) => (
              <li key={p} className="border-b border-line py-4 text-sm">
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button href="/about" variant="secondary">
              More about us
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
