import { services } from "@/data/site";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureGrid from "@/components/ui/FeatureGrid";

type Props = { title?: string; text?: string };

export default function Services({
  title = "Full-service denim production",
  text = "One partner for every step of your private label jeans line.",
}: Props) {
  return (
    <Section tone="dark">
      <SectionHeading label="What we do" title={title} text={text} tone="light" />
      <FeatureGrid items={services} tone="dark" />
    </Section>
  );
}
