import { mission, vision, company } from "@/data/site";
import Section from "@/components/ui/Section";

export default function MissionVision() {
  return (
    <Section tone="stone">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="mb-4 text-sm font-medium text-muted">Mission</p>
          <p className="text-2xl font-medium leading-snug tracking-tight md:text-3xl">{mission}</p>
          <p className="mt-8 text-sm text-muted">Our motto: “{company.slogan}.”</p>
        </div>
        <div>
          <p className="mb-4 text-sm font-medium text-muted">Vision</p>
          <ul className="border-t border-ink">
            {vision.map((v) => (
              <li key={v} className="border-b border-line py-4">
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
