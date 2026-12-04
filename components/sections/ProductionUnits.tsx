import { productionUnits } from "@/data/site";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ProductionUnits() {
  return (
    <Section>
      <SectionHeading
        label="Our units"
        title="Everything in-house"
        text="An integrated denim and woven plant. Each unit focuses on one job, all working to the approved sample."
      />
      <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {productionUnits.map((u, i) => (
          <article key={u.id} id={u.id} className="scroll-mt-24 bg-white p-8 md:p-10">
            <span className="text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-6 text-lg font-medium">{u.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{u.text}</p>
            {u.facts && (
              <ul className="mt-6 space-y-2 border-t border-line pt-6 text-sm">
                {u.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
