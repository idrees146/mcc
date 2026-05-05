import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about/hero/about-hero";
import { PillarsSection } from "@/components/sections/about/pillars/pillars-section";
import { AboutLeadershipSection } from "@/components/sections/about/leadership/leadership-section";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "MCC Deveolper has been the foundational force behind Islamabad's most ambitious infrastructural and commercial projects for over two decades.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <PillarsSection />
      <AboutLeadershipSection />
    </>
  );
}
