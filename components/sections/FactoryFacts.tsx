import Image from "next/image";
import { factoryFacts } from "@/data/site";
import Section from "@/components/ui/Section";

export default function FactoryFacts() {
  return (
    <Section tone="stone">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="mb-4 text-sm font-medium text-muted">Factory in Istanbul</p>
          <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">Capacity report</h2>
          <dl className="mt-10 border-t border-ink">
            {factoryFacts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:justify-between sm:gap-8">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="text-sm font-medium sm:text-right">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-white">
          <Image
            src="/images/company/3.jpg"
            alt="Inside the EIC factory in Esenler, Istanbul"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </Section>
  );
}
