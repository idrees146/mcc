import { Building2, Layers, Wrench } from "lucide-react";
import { Container } from "@/components/layout/container";
import { FeatureBullet } from "./feature-bullet";
import { BuildingImageGrid } from "./building-image-grid";

const FEATURES = [
  {
    icon: <Building2 className="size-5" aria-hidden />,
    title: "Commercial Complexes",
    description: "Multi-story office spaces engineered for modern corporate needs.",
  },
  {
    icon: <Layers className="size-5" aria-hidden />,
    title: "Deep Foundation Work",
    description: "Piling, caissons, and retaining walls for challenging terrains.",
  },
  {
    icon: <Wrench className="size-5" aria-hidden />,
    title: "Structural Steel Erection",
    description: "Precision fitting and welding by certified industrial ironworkers.",
  },
] as const;

export function BuildingSection() {
  return (
    <section id="building" className="bg-brand-surface py-20 lg:py-28 scroll-mt-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <p className="font-bold text-sm uppercase tracking-[0.15em] text-[#7e5700]">
              Vertical Development
            </p>
            <h2 className="font-heading font-black text-brand-navy text-4xl sm:text-5xl uppercase tracking-[-0.03em] leading-[1.05]">
              Building Construction
            </h2>
            <p className="text-brand-body text-base sm:text-lg leading-relaxed">
              Our building construction division focuses on high-end commercial,
              institutional, and mixed-use developments. We utilize advanced framing
              techniques, reinforced structural steel, and rigorous safety protocols to
              deliver structures that stand the test of time.
            </p>
            <div className="flex flex-col gap-5 pt-4">
              {FEATURES.map((f) => (
                <FeatureBullet key={f.title} {...f} />
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <BuildingImageGrid />
          </div>
        </div>
      </Container>
    </section>
  );
}
