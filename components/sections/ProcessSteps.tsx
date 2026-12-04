import { processSteps } from "@/data/site";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureGrid from "@/components/ui/FeatureGrid";
import Button from "@/components/ui/Button";

export default function ProcessSteps() {
  return (
    <Section>
      <SectionHeading
        label="How we work"
        title="From tech pack to shipment"
        text="A clear four-step process that keeps your order on time and on spec."
        action={
          <Button href="/contact" variant="secondary">
            Send your tech pack
          </Button>
        }
      />
      <FeatureGrid items={processSteps} />
    </Section>
  );
}
