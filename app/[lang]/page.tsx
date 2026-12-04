import HeroVideo from "@/components/sections/HeroVideo";
import AboutIntro from "@/components/sections/AboutIntro";
import Services from "@/components/sections/Services";
import CollectionsGrid from "@/components/sections/CollectionsGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";
import WhyUs from "@/components/sections/WhyUs";
import Gallery from "@/components/sections/Gallery";
import LatestPosts from "@/components/blog/LatestPosts";
import Faq from "@/components/sections/Faq";
import CtaBanner from "@/components/sections/CtaBanner";

export default function HomePage() {
  return (
    <>
      <HeroVideo />
      <AboutIntro />
      <Services />
      <CollectionsGrid limit={4} />
      <ProcessSteps />
      <WhyUs />
      <Gallery limit={8} />
      <LatestPosts />
      <Faq />
      <CtaBanner />
    </>
  );
}
