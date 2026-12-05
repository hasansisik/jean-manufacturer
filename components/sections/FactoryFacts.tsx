import Image from "next/image";
import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";

export default async function FactoryFacts() {
  const t = await getDictionary();

  return (
    <Section tone="stone">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="mb-4 text-sm font-medium text-muted">{t.factory.label}</p>
          <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">{t.factory.title}</h2>
          <dl className="mt-10 border-t border-ink">
            {t.factory.facts.map((f) => (
              <div
                key={f.label}
                className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:justify-between sm:gap-8"
              >
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="text-sm font-medium sm:text-right">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-white">
          <Image
            src="/images/iec/pattern-cad.jpg"
            alt={t.factory.imageAlt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </Section>
  );
}
