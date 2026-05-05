import { Container } from "@/components/layout/container";
import { FeaturedExpertiseCard } from "./featured-expertise-card";
import { PavingCard } from "./paving-card";
import { EngineeringCard } from "./engineering-card";

export function ExpertiseSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container className="flex flex-col gap-10 lg:gap-14">
        <div className="flex flex-col gap-3">
          <h2 className="font-heading font-black uppercase text-brand-navy text-4xl sm:text-5xl tracking-[-0.03em] leading-[1.05]">
            Our Expertise
          </h2>
          <span aria-hidden className="h-1 w-20 bg-brand-amber rounded-sm" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-6 lg:auto-rows-[1fr]">
          <div className="lg:row-span-2 lg:min-h-[600px]">
            <FeaturedExpertiseCard />
          </div>
          <PavingCard />
          <EngineeringCard />
        </div>
      </Container>
    </section>
  );
}
