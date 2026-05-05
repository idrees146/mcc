import { Route, Wrench, Mountain, ParkingSquare } from "lucide-react";
import { Container } from "@/components/layout/container";
import { PavingFeatureCard } from "./paving-feature-card";
import { PavingImageCard } from "./paving-image-card";

const FEATURES = [
  {
    icon: <Route className="size-9" />,
    title: "Highway Construction",
    description:
      "High-volume roadways engineered for heavy load-bearing capacity and longevity.",
  },
  {
    icon: <Wrench className="size-9" />,
    title: "Milling & Resurfacing",
    description:
      "Precision removal of deteriorated layers and application of new, high-grade asphalt.",
  },
  {
    icon: <Mountain className="size-9" />,
    title: "Site Preparation",
    description:
      "Grading, excavation, and sub-base installation for optimal drainage and stability.",
  },
  {
    icon: <ParkingSquare className="size-9" />,
    title: "Commercial Lots",
    description:
      "Large-scale paving for retail centers, industrial parks, and logistics hubs.",
  },
] as const;

export function PavingSection() {
  return (
    <section
      id="paving"
      className="bg-brand-navy text-white py-20 lg:py-28 scroll-mt-24"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <PavingImageCard />
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-6">
            <p className="font-bold text-sm uppercase tracking-[0.15em] text-brand-amber">
              Horizontal Infrastructure
            </p>
            <h2 className="font-heading font-black text-white text-4xl sm:text-5xl uppercase tracking-[-0.03em] leading-[1.05]">
              Asphalt Paving &amp; Roadwork
            </h2>
            <p className="max-w-[640px] text-base sm:text-lg text-[#b5c8df] leading-relaxed">
              We lay the groundwork for progress. Our paving division handles everything
              from complex highway interchanges to extensive industrial parking facilities.
              We prioritize aggregate quality, temperature control during laydown, and
              precise compaction to ensure a smooth, durable surface.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-2">
              {FEATURES.map((f) => (
                <PavingFeatureCard key={f.title} {...f} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
