import { ShieldCheck, Award, Target } from "lucide-react";
import { Container } from "@/components/layout/container";
import { PillarCard } from "./pillar-card";

const PILLARS = [
  {
    icon: <ShieldCheck className="size-9" />,
    title: "Integrity",
    description:
      "Our structural integrity reflects our moral framework. Honest bidding, transparent timelines, and unyielding adherence to architectural blueprints.",
  },
  {
    icon: <Award className="size-9" />,
    title: "Quality",
    description:
      "Sourcing premium materials and utilizing advanced paving and structural techniques. We measure success by the decades our constructions withstand.",
  },
  {
    icon: <Target className="size-9" />,
    title: "Precision",
    description:
      "Micro-level tolerances yield macro-level excellence. From initial survey to final inspection, precision dictates every operational phase.",
  },
] as const;

export function PillarsSection() {
  return (
    <section className="bg-brand-surface py-20 lg:py-28">
      <Container className="flex flex-col gap-14 lg:gap-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="font-heading font-black text-brand-navy text-4xl sm:text-5xl uppercase tracking-[-0.03em]">
              Our Pillars
            </h2>
            <span aria-hidden className="h-1 w-24 bg-brand-amber rounded-sm" />
          </div>
          <p className="border-l-2 border-brand-border/40 pl-4 max-w-md text-sm sm:text-base text-brand-body leading-relaxed">
            Every cubic yard of concrete poured and every steel beam erected by MCC is
            governed by these uncompromising principles.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 lg:items-end">
          {PILLARS.map((pillar, idx) => (
            <PillarCard
              key={pillar.title}
              icon={pillar.icon}
              title={pillar.title}
              description={pillar.description}
              className={
                idx === 1 ? "lg:translate-y-12" : idx === 2 ? "lg:translate-y-24" : ""
              }
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
