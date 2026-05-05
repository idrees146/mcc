import { HomeHero } from "@/components/sections/home/hero/hero";
import { ExpertiseSection } from "@/components/sections/home/expertise/expertise-section";
import { WhyChooseSection } from "@/components/sections/home/why-choose/why-choose-section";
import { ProcessSection } from "@/components/sections/home/process/process-section";
import { FeaturedProjectsSection } from "@/components/sections/home/featured-projects/featured-projects-section";
import { LeadershipSection } from "@/components/sections/home/leadership/leadership-section";
import { HomeCta } from "@/components/sections/home/cta/home-cta";
import { WhatsAppFloat } from "@/components/sections/home/whatsapp-float/whatsapp-float";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <LeadershipSection />
      <ExpertiseSection />
      <WhyChooseSection />
      <ProcessSection />
      <FeaturedProjectsSection />
      <HomeCta />
      <WhatsAppFloat />
    </>
  );
}
