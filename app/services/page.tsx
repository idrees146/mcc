import type { Metadata } from "next";
import { ServicesHero } from "@/components/sections/services/hero/services-hero";
import { BuildingSection } from "@/components/sections/services/building/building-section";
import { SpecsSection } from "@/components/sections/services/specs/specs-section";
import { PavingSection } from "@/components/sections/services/paving/paving-section";
import { CtaBand } from "@/components/sections/_shared/cta-band";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "MCC Deveolper offers building construction, structural engineering, asphalt paving, and roadwork services across Islamabad with ISO-certified quality and regulatory compliance.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <BuildingSection />
      <SpecsSection />
      <PavingSection />
      <CtaBand
        title="Ready to break ground?"
        description="Consult with our engineering team to outline the scope, timeline, and structural requirements of your next project."
        primaryAction={{ label: "Initiate Project Consultation", href: "/contact" }}
        topAccent
      />
    </>
  );
}
