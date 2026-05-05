import { Container } from "@/components/layout/container";
import { FounderPortrait } from "./founder-portrait";
import { LeadershipContent } from "./leadership-content";

export function LeadershipSection() {
  return (
    <section className="relative bg-brand-surface-2 py-20 lg:py-24 overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <FounderPortrait />
          </div>
          <div className="lg:col-span-7">
            <LeadershipContent />
          </div>
        </div>
      </Container>
    </section>
  );
}
