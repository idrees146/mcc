import { Truck, BadgeCheck, FileCheck2, Users } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SpecCard } from "./spec-card";

const SPECS = [
  {
    icon: <Truck className="size-7" />,
    title: "Heavy Duty Equipment",
    description: "Fleet of modern excavators, cranes, and loaders.",
  },
  {
    icon: <BadgeCheck className="size-7" />,
    title: "ISO Certified",
    description: "Strict adherence to international quality standards.",
  },
  {
    icon: <FileCheck2 className="size-7" />,
    title: "Regulatory Compliance",
    description: "Full adherence to local building codes and zoning.",
  },
  {
    icon: <Users className="size-7" />,
    title: "Project Management",
    description: "Dedicated on-site supervisors and engineers.",
  },
] as const;

export function SpecsSection() {
  return (
    <section className="bg-brand-surface-2 py-12 lg:py-16">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {SPECS.map((s) => (
            <SpecCard key={s.title} {...s} />
          ))}
        </div>
      </Container>
    </section>
  );
}
