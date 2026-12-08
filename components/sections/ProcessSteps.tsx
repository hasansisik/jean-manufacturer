import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureGrid from "@/components/ui/FeatureGrid";
import Button from "@/components/ui/Button";

export default async function ProcessSteps() {
  const t = await getDictionary();

  return (
    <Section>
      <SectionHeading
        label={t.process.label}
        title={t.process.title}
        text={t.process.text}
        action={
          <Button href="/contact" variant="secondary">
            {t.common.sendTechPack}
          </Button>
        }
      />
      <FeatureGrid items={t.process.items} icons={["brief", "pattern", "production", "ship"]} />
    </Section>
  );
}
