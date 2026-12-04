import { whyUs, company } from "@/data/site";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureGrid from "@/components/ui/FeatureGrid";

export default function WhyUs() {
  return (
    <Section tone="stone">
      <SectionHeading label={`Why ${company.name}`} title={company.motto} />
      <FeatureGrid items={whyUs} />
    </Section>
  );
}
