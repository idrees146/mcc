import Image from "next/image";
import { ShieldCheck, ClipboardCheck, Clock, MapPinned } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/_shared/section-heading";
import { ValueCard } from "./value-card";

const VALUES = [
  {
    icon: <ClipboardCheck className="size-6" aria-hidden />,
    title: "Engineering-First Quality",
    description:
      "Every project is structurally reviewed by certified engineers and built with documented material specifications — no shortcuts, no surprises.",
  },
  {
    icon: <ShieldCheck className="size-6" aria-hidden />,
    title: "Zero-Compromise Safety",
    description:
      "OSHA-aligned site protocols, PPE-mandatory crews, and weekly safety audits keep our sites incident-free across every phase.",
  },
  {
    icon: <Clock className="size-6" aria-hidden />,
    title: "On-Schedule Delivery",
    description:
      "Milestone-based execution with weekly client reporting. We hit our handover dates because the schedule is engineered, not estimated.",
  },
  {
    icon: <MapPinned className="size-6" aria-hidden />,
    title: "Local Capital-Region Expertise",
    description:
      "Two decades navigating Islamabad's permitting, zoning, and terrain — from Blue Area towers to E-Sector residential blocks.",
  },
] as const;

export function WhyChooseSection() {
  return (
    <section className="bg-brand-surface py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,420px)] lg:gap-16 items-center">
          <div className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="Why MCC Deveolper"
              title={
                <>
                  Built on Standards.
                  <br />
                  <span className="text-brand-amber">Delivered on Trust.</span>
                </>
              }
              description="Choosing a developer is choosing a 20-year structural commitment. Here's what makes our work outlast the competition."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {VALUES.map((value) => (
                <ValueCard key={value.title} {...value} />
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md shadow-[0_25px_50px_-12px_rgba(22,40,57,0.25)]">
            <Image
              src="/buildings.jpg"
              alt="High-rise commercial development under construction in Islamabad"
              fill
              sizes="(min-width:1024px) 420px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-brand-navy/15 to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-3 text-white">
              <div>
                <p className="font-heading font-black text-brand-amber text-4xl sm:text-5xl leading-none">
                  20+
                </p>
                <p className="text-xs sm:text-sm uppercase tracking-[0.1em] mt-1.5">
                  Years engineering Islamabad
                </p>
              </div>
              <span
                aria-hidden
                className="hidden sm:block h-12 w-1 bg-brand-amber rounded-full"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
