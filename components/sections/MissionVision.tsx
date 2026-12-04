import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";

export default async function MissionVision() {
  const t = await getDictionary();

  return (
    <Section tone="stone">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="mb-4 text-sm font-medium text-muted">{t.mission.missionLabel}</p>
          <p className="text-2xl font-medium leading-snug tracking-tight md:text-3xl">{t.mission.mission}</p>
          <p className="mt-8 text-sm text-muted">
            {t.mission.mottoLabel}: “{t.company.slogan}.”
          </p>
        </div>
        <div>
          <p className="mb-4 text-sm font-medium text-muted">{t.mission.visionLabel}</p>
          <ul className="border-t border-ink">
            {t.mission.vision.map((v) => (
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
