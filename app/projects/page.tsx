import type { Metadata } from "next";
import { ProjectsHero } from "@/components/sections/projects/hero/projects-hero";
import { ProjectsSection } from "@/components/sections/projects/projects-section";
import { CtaBand } from "@/components/sections/_shared/cta-band";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore the portfolio of MCC Deveolper — building construction, asphalt paving, and roadwork projects delivered across Islamabad with precision engineering.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsSection />
      <CtaBand
        title="Have a project in mind?"
        description="Tell us about the scope and we'll come back with a structured proposal — engineered to your timeline, terrain, and load requirements."
        primaryAction={{ label: "Request a Bid", href: "/contact" }}
        secondaryAction={{ label: "Our Services", href: "/services" }}
        tone="dark"
      />
    </>
  );
}
