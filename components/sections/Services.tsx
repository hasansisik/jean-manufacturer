import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureGrid from "@/components/ui/FeatureGrid";

export default async function Services({ title }: { title?: string }) {
  const t = await getDictionary();

  return (
    <Section tone="dark">
      <SectionHeading
        label={t.services.label}
        title={title ?? t.services.title}
        text={t.services.text}
        tone="light"
      />
      <FeatureGrid items={t.services.items} tone="dark" icons={["label", "pattern", "wash", "production"]} />
    </Section>
  );
}
