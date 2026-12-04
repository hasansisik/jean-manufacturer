import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import StatsBar from "@/components/sections/StatsBar";
import ProductionUnits from "@/components/sections/ProductionUnits";
import FactoryFacts from "@/components/sections/FactoryFacts";
import ProcessSteps from "@/components/sections/ProcessSteps";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Production",
  description:
    "Pattern & sampling, cutting, embroidery, sewing, washing and packing units in our Istanbul jeans factory. Capacity 10,000 pcs/month.",
};

export default function ProductionPage() {
  return (
    <>
      <PageHero
        title="Production"
        text="An all-in-one plant in Istanbul with zero-tolerance quality control at every step."
        image="/images/company/3.jpg"
      />
      <StatsBar />
      <ProductionUnits />
      <FactoryFacts />
      <ProcessSteps />
      <CtaBanner />
    </>
  );
}
