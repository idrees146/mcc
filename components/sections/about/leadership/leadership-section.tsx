import Link from "next/link";
import { Eye, Handshake, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { LeadershipImage } from "./leadership-image";
import { LeadershipFeature } from "./leadership-feature";

export function AboutLeadershipSection() {
  return (
    <section className="bg-brand-surface-2 border-y border-brand-border/15 py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <LeadershipImage />
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-6">
            <span className="self-start bg-brand-navy text-brand-amber font-heading font-bold text-xs uppercase tracking-[0.1em] px-3 py-1">
              Executive Leadership
            </span>
            <h2 className="font-heading font-black uppercase text-brand-navy text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05]">
              Meet
              <br />
              Mubassir Khan.
            </h2>
            <p className="text-brand-body text-base sm:text-lg leading-relaxed">
              Under the direction of Owner &amp; Chief Developer Mubassir Khan, MCC has
              evolved from a local contractor to a definitive force in regional
              infrastructure development.
            </p>
            <div className="flex flex-col gap-5 pt-2">
              <LeadershipFeature
                icon={<Eye className="size-5" aria-hidden />}
                title="Visionary Oversight"
                description="Directing master planning and strategic urban development projects."
              />
              <LeadershipFeature
                icon={<Handshake className="size-5" aria-hidden />}
                title="Stakeholder Trust"
                description="Maintaining unshakeable alliances with civic authorities and private investors."
              />
            </div>
            <Button
              asChild
              className="self-start h-12 px-7 mt-2 bg-brand-navy text-white hover:bg-brand-navy/90 font-heading font-bold uppercase tracking-tight rounded-md"
            >
              <Link href="/projects">
                View Full Portfolio
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
