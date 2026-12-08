import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureGrid from "@/components/ui/FeatureGrid";

export default async function WhyUs() {
  const t = await getDictionary();

  return (
    <Section tone="stone">
      <SectionHeading label={t.whyUs.label} title={t.company.motto} />
      <FeatureGrid items={t.whyUs.items} icons={["quality", "technology", "export", "stock"]} />
    </Section>
  );
}
