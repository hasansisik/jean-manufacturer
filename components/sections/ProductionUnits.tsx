import { productionUnitKeys } from "@/data/site";
import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default async function ProductionUnits() {
  const t = await getDictionary();

  return (
    <Section>
      <SectionHeading label={t.units.label} title={t.units.title} text={t.units.text} />
      <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {productionUnitKeys.map((key, i) => {
          const u = t.units.items[key];
          return (
            <article key={key} id={key} className="scroll-mt-24 bg-white p-8 md:p-10">
              <span className="text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-lg font-medium">{u.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{u.text}</p>
              <ul className="mt-6 space-y-2 border-t border-line pt-6 text-sm">
                {u.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
